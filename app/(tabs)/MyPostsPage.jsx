import { View, Text, Pressable } from 'react-native'
import React from 'react'
import Navbar from '../../components/Navbar'
import Post from '../../components/Post'
import { useRouter } from "expo-router";

const MyPostsPage = () => {

    const router = useRouter()
  return (
    <>
    <Navbar/>
    <View style={{flex:1, backgroundColor:'white'}}>
      <Pressable
          onPress={()=>{
            router.push({
              pathname: '/PostFull',
              params: dummyPostData
            })
          }}
          >
      <Post
      user={'Asad Qureshi'} 
      time={'9/9/25'}
      location={'Ghanta Ghar, Jabalpur, Madhya Pradesh'}
      image={'https://t3.ftcdn.net/jpg/02/01/41/92/360_F_201419293_4CQG3pEVyRltQzy7ImZMJvWntCsMS4TM.jpg'}
      category={'potholes'}
      status={'Acknowledged'}
      title={"Big Potholes on the road"}
      description={"This pothole is here for a month now, and no action has been taken. Please fix immediately."}
      upvotes={0}
      downvotes={0}
      />
      </Pressable>
    </View>
    </>
  )
}

export default MyPostsPage