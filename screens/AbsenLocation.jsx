import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from 'expo-location';
import { useNavigation } from "@react-navigation/native";

export default function AbsenLocation({route}) {

  const {type} = route.params

  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState([]);
  const [errorMsg, setErrorMsg] = useState(null);
  const navigation = useNavigation();

  useEffect(() => {
    async function getCurrentLocation() {
      console.log("Requesting location permission...");
      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }
      let newLoc = await Location.getCurrentPositionAsync({});
      let address = await Location.reverseGeocodeAsync(newLoc.coords);
      setLocation(newLoc);
      setAddress(address);
      console.log("Location acquired:", newLoc);
      console.log("Address acquired:", address);
    }
    getCurrentLocation();
  }, []);

  const toRad = (value) => (value * Math.PI) / 180;
  
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    return distance; // Distance in kilometers
  };
  // Assume location2 is obtained from another source or user input
  let location2 = { coords: { latitude: 2.714366, longitude: 99.619182 } };

  const distance = calculateDistance(
    location?.coords.latitude,
    location?.coords.longitude,
    location2.coords.latitude,
    location2.coords.longitude
  );

  const handleScan = () => {
    if (distance > 0.3) {
      console.log("Anda tidak berada di lokasi sekolah, tidak dapat scan barcode");
      return;
    }
    console.log("Scanning barcode...");
    // Implement barcode scanning logic here

    navigation.replace('AbsenSuccess', {type:type})
  };

    
  return (
    <View className="flex-1">
      {/* Map */}
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: location2.coords.latitude,
          longitude: location2.coords.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        <Marker
          coordinate={{ latitude: location?.coords.latitude, longitude: location?.coords.longitude }}
          title="Lokasi Anda"
        />

        <Marker
          coordinate={{ latitude: location2.coords.latitude, longitude: location2.coords.longitude }}
          title="Lokasi Sekolah"
        />
      </MapView>

      {/* Info Box */}
      <View className="absolute bottom-20 w-full px-4">
        <View className="bg-black/80 p-4 rounded-lg">
          <Text className={["font-semibold", "text-red-500", distance > 0.3 ? "text-red-500" : "text-green-500"].join(" ")}>
            Anda {distance > 0.3 ? "tidak" : ""} berada di lokasi sekolah
          </Text>
          <Text className="text-white mt-1">
            {address[0]?.name}, {address[0]?.city}, {address[0]?.region}, {address[0]?.country}
          </Text>
          <Text className="text-gray-300">
            Anda berjarak {distance.toFixed(2)} km dari titik koordinat sekolah
          </Text>
        </View>
      </View>

      {/* Scan Button */}
      <TouchableOpacity onPress={handleScan} className={"absolute bottom-4 w-full py-4 " + (distance > 0.3 ? "bg-gray-400" : "bg-blue-600")} disabled={distance > 0.3 ? true : false}>
        <Text className="text-center text-white font-semibold">Scan Barcode</Text>
      </TouchableOpacity>
    </View>
  );
}
