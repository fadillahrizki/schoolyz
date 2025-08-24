import React, { useEffect } from "react";
import { View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function AbsenSuccess({route}) {
  const {type} = route.params

  const navigation = useNavigation();

  useEffect(()=>{
    setTimeout(()=>{
      navigation.replace('Home')
    }, 5000)
  },[])

  return (
    <View className="flex-1 justify-center items-center bg-gray-100 px-6">
      <View className="bg-white rounded-2xl p-8 items-center shadow-lg">
        <MaterialIcons name="check-circle" size={64} color="#22c55e" />
        <Text className="mt-4 text-lg font-medium text-black">
          Absen {type} Berhasil
        </Text>
      </View>
    </View>
  );
}
