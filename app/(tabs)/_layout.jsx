import { View, Text } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import Ionicons from '@expo/vector-icons/Ionicons';
import FontAwesome from '@expo/vector-icons/FontAwesome';


const _Layout = () => {
  return (
    <Tabs
    screenOptions={{
        tabBarStyle: {
            height:75,
            paddingTop:5
            
        }
    }}
    >
        <Tabs.Screen 
            name='index'
            
            options={{
                title:'Home',
                headerShown:false,
                tabBarIcon: ({focused, color, size})=>(
                    <Ionicons name={focused?'home':'home-outline'} color={color} size={size} />
                )
            }}
        />
        <Tabs.Screen 
            name='RequestPage'
            
            options={{
                title:'Post',
                headerShown:false,
                tabBarIcon: ({focused, color, size})=>(
                    <FontAwesome name={focused?'plus-square':'plus-square-o'} size={size} color={color} />
                    
                )
            }}
        />
        <Tabs.Screen 
            name='MyPostsPage'
            
            options={{
                title:'My Posts',
                headerShown:false,
                tabBarIcon: ({focused, color, size})=>(
                    <Ionicons name={focused?'newspaper':'newspaper-outline'} color={color} size={size} />
                )
            }}
        />
        
    </Tabs>
  )
}

export default _Layout