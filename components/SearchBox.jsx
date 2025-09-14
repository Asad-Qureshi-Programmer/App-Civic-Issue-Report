import { View, Text, TextInput } from 'react-native'
import React from 'react'
import EvilIcons from '@expo/vector-icons/EvilIcons';

const SearchBox = () => {
  return (
    <>
    <View className=' border border-[#b7b7b7] rounded-full px-2 py-1 flex flex-row items-center gap-1 mx-6'>
    <EvilIcons name="search" size={24} color="#9c9a9a" />
    <TextInput className=' w-full' placeholder='Search here' />
    </View>
    </>
  )
}

export default SearchBox