import { Text, View, ImageBackground, Pressable, TouchableHighlight, ScrollView } from "react-native";
import SearchBox from "../../components/SearchBox";
import Post from "../../components/Post";
import Navbar from "../../components/Navbar";
import { useRouter } from "expo-router";

export default function Index() {

  const router = useRouter()

  return (
    <>
    <Navbar />
    <View className='flex-1 bg-white '>
    <ScrollView className='  bg-white '
    contentContainerStyle={{ flexGrow: 1 }}
  
    nestedScrollEnabled={true}
    >

      <View style={{backgroundColor:'#60FF95',  borderRadius:20, height:190, marginBottom:30, marginHorizontal:20}}>
        <ImageBackground
        source={require("../../assets/curve-pattern.png")}
        className='flex-1'
        imageStyle={{ opacity: 0.2 }}
        
      >
        <Text style={{fontSize:22, color:'#2d2d2d'}} className='m-6' >Upvote the relevant requests from your location or <Text className='font-bold' style={{fontWeight:'bold'}} >Post a New Request</Text> </Text>

      <TouchableHighlight  className='bg-[#333333] w-32 rounded-md px-3 py-2 mx-6' >
        <Text className='text-white text-center' >New Request</Text>
      </TouchableHighlight>
        </ImageBackground>
      </View> 

      <SearchBox  />
      <View className='my-5 '>
      <Pressable
          onPress={()=>{
            router.push({
              pathname: '/PostFull'
              
            })
          }}
          >
      <Post/>
      </Pressable>

      <Pressable
          onPress={()=>{
            router.push({
              pathname: '/PostFull'
              
            })
          }}
          >
      <Post/>
      </Pressable>
      
      </View>

    </ScrollView>
    </View>
    </>
  );
}
