import { View, Text, Image } from 'react-native'
import React from 'react'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Entypo from '@expo/vector-icons/Entypo';
import { colors } from '../constants/colors';


const Navbar = () => {
  
  return (
    <>
    <View className='flex flex-row justify-between px-5 py-5 items-center bg-white '  >
      
      <View className='w-[50%] '>
        <View className='flex flex-row '>
        <Entypo name="location-pin" size={24} color={colors.primary} />
        <Text className='font-semibold text-lg truncate ' numberOfLines={1} ellipsizeMode="tail">Jabalpur Engineering College</Text>
        </View>
        <Text className='text-sm' numberOfLines={1} ellipsizeMode="tail">Patan Road, Central Ordinance</Text>
      </View>

      <View className='bg-blue-200 p-3 rounded-full px-5'>
      <FontAwesome5 name="user-alt" size={20} color="black" />
      </View>
    </View>
    </>
  )
}

export default Navbar