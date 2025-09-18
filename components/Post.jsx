import { View, Text, Image, Pressable } from 'react-native'
import React, { useEffect, useState } from 'react'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';

const Post = ({user, time, location, image, category, status, title, description, upvotes, downvotes, setUpvotes, setDownvotes}) => {

  const router = useRouter()

  const [voted, setVoted] = useState({
    up: false,
    down: false
  })

  const [voteCount, setVoteCount] = useState({
    up:Number(upvotes) || 0, 
    down: Number(downvotes) || 0
  })

  // useEffect(() => {
  //   setUpvotes(voteCount.up)
  //   setDownvotes(voteCount.down)
  
  // }, [voteCount])
  
  

  return (
   
    <View className=' rounded-lg py-6 border-t px-6 border-y-bordergrey'>
      <View className='flex flex-row justify-between items-center'>
        <View className='flex flex-row items-center gap-2'>
          <View className='bg-blue-200 p-2 rounded-full'>
          <FontAwesome5 name="user-alt" size={10} color="black" />
          </View>
          <Text className='font-medium'>{user}</Text>
        </View>
        <View>
          <Text className='text-lightgrey'>{time}</Text>
        </View>
      </View>
      <Text className='w-[65%] truncate text-sm text-lightgrey' numberOfLines={1} ellipsizeMode="tail" >{location}</Text>

      <Image source={
        // require('../assets/Damaged-Roads.webp')
        {'uri':image}
        } className='w-full h-60 rounded-3xl my-3' pointerEvents="none"  />

    <View className='flex flex-row items-center justify-between mb-3'>
      <View className='bg-dark px-3 py-1 rounded-full self-start'>
        <Text className='text-white text-sm'>{category}</Text>
      </View>

      <View className='flex flex-row items-center gap-2'>
        <View className='w-3 h-3  bg-blue-400 rounded-full' ></View>
        <Text className='text-sm text-[#555555]'>{status}</Text>
      </View>
    </View>

      <Text className='text-2xl font-medium mb-0'>{title}</Text>

      <Text className='text-[#7a7a7a]'>{description}</Text>

      <View className='flex flex-row items-center gap-3 mt-7'>
        <View className='flex flex-row self-start gap-2 bg-blue-100 px-3 h-8 rounded-full items-center justify-center'>
          <Pressable width={'fit'} onPress={()=>{
            setVoted((prev)=>{
              const newUp = !prev.up
              const prevDown= prev.down
              setVoteCount((prev)=>({up:prev.up+(newUp? 1: -1) , down:prev.down+(prevDown?-1:0)}))
              return {up:newUp, down:false}
          })
           }}
          className='flex flex-row gap-1 items-center ' 
          >
          <MaterialCommunityIcons name={voted.up?"arrow-up-bold":"arrow-up-bold-outline"} size={voted.up?22:20} color="black" />
          <Text>{voteCount.up}</Text>
          </Pressable>

          <Pressable width={'fit'} onPress={()=>{
            setVoted((prev)=>{
              const newDown = !prev.down
              const prevUp= prev.up
              setVoteCount((prev)=>({up:prev.up+(prevUp?-1:0), down:prev.down+(newDown?1:-1)}))
              return {up:false, down:newDown}
          }) 
          }}
          className='flex flex-row gap-1 items-center '
          >
          <MaterialCommunityIcons name={voted.down?'arrow-down-bold': 'arrow-down-bold-outline'} size={voted.down?22:20} color="black" />
          <Text>{voteCount.down}</Text>
          </Pressable>
        </View>

        <View className='flex flex-row items-center bg-blue-100 px-2 rounded-full h-8 gap-1'
        >
          <Ionicons name="chatbubble-outline" size={17} color="black" />
          <Text>5</Text>
          
        </View>

        <View className='flex flex-row items-center bg-blue-100 px-2 rounded-full h-8 gap-1'>
          <Ionicons name="share-social-outline" size={18} color="black" />
          <Text>5</Text>
        </View>

        
      </View>
    </View>
  )
}

export default Post