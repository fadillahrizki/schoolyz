import { View, Text, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons"; // pastikan sudah install: expo install @expo/vector-icons
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
const navigation = useNavigation();

  const handleMasuk = () => {
    console.log("Absen Masuk dipilih");

    navigation.navigate('AbsenLocation', {type:"Masuk"})
  };

  const handleKeluar = () => {
    console.log("Absen Keluar dipilih");

    navigation.navigate('AbsenLocation', {type:"Keluar"})
  };

  return (
    <View className="flex-1 bg-white justify-center items-center px-6">
      {/* Judul */}
      <Text className="text-black text-base mb-6 text-center">
        Pilih jenis abensi yang akan Anda lakukan
      </Text>

      {/* Tombol Absen */}
      <View className="flex-row gap-4">
        {/* Absen Masuk */}
        <TouchableOpacity
          onPress={handleMasuk}
          className="bg-blue-600 rounded-2xl w-24 h-24 justify-center items-center shadow-md"
        >
          <MaterialCommunityIcons name="login" size={32} color="white" />
          <Text className="text-white mt-2">Masuk</Text>
        </TouchableOpacity>

        {/* Absen Keluar */}
        <TouchableOpacity
          onPress={handleKeluar}
          className="bg-blue-600 rounded-2xl w-24 h-24 justify-center items-center shadow-md"
        >
          <MaterialCommunityIcons name="logout" size={32} color="white" />
          <Text className="text-white mt-2">Keluar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
