import { Text, View, ImageBackground, Pressable, TouchableHighlight, ScrollView, Button } from "react-native";
import SearchBox from "../../components/SearchBox";
import Post from "../../components/Post";
import Navbar from "../../components/Navbar";
import { useRouter } from "expo-router";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";



export default function Index() {

  const router = useRouter()
  const postdata = useLocalSearchParams()
  const [upVotes, setUpvotes] = useState(0)
  const [downVotes, setDownvotes] = useState(0)
 

  console.log("POst Data Title: ", postdata.title)
  const [allPostsData, setAllPostsData] = useState([])


  // Load posts from storage when screen mounts
  useEffect(() => {
    const loadPosts = async () => {
      const storedPosts = await AsyncStorage.getItem("posts");
      if (storedPosts) {
        setAllPostsData(JSON.parse(storedPosts));
      }
    };
    loadPosts();
  }, []);

  

// Add new post if passed in params
useEffect(() => {
  const addPost = async () => {
    if (postdata && Object.keys(postdata).length > 0) {
      const newPost = { ...postdata };

      setAllPostsData((prev) => {
        // ✅ avoid duplicates
        const exists = prev.some(
          (p) => p.title === newPost.title && p.description === newPost.description
        );
        if (exists) return prev;

        const updated = [newPost, ...prev ];
        AsyncStorage.setItem("posts", JSON.stringify(updated));
        return updated;
      });
    }
  };

  addPost();
}, [postdata]); // 👈 re-run only when params change

  const dummyPostData = {
      user:'Asad Qureshi',
      time:'9/9/25',
      location:'Ghanta Ghar, Jabalpur, Madhya Pradesh',
      image:'https://t3.ftcdn.net/jpg/02/01/41/92/360_F_201419293_4CQG3pEVyRltQzy7ImZMJvWntCsMS4TM.jpg',
      category:'potholes',
      status:'Acknowledged',
      title:"Big Potholes on the road",
      description:"This pothole is here for a month now, and no action has been taken. Please fix immediately.",
      upvotes:0,
      downvotes:0
  }

  const clearPosts = async () => {
  await AsyncStorage.removeItem("posts");
  setAllPostsData([]);
};

  
console.log("All posts: ", allPostsData)
  return (
    <>
    <Navbar/>
    {/* <Button title='clear posts' className='self-start' onPress={()=>clearPosts()} /> */}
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

      <TouchableHighlight  className='bg-[#333333] w-32 rounded-md px-3 py-2 mx-6'
      onPress={()=>router.push({
        pathname:'/RequestPage',
        
      })}
      >
        <Text className='text-white text-center' >New Request</Text>
      </TouchableHighlight>
        </ImageBackground>
      </View> 

      <SearchBox  />
      <View className='my-5 '>

      {allPostsData.length>0 && allPostsData.map((postdata, index)=> <Pressable
      key={index}
          onPress={()=>{
            router.push({
              pathname: '/PostFull',
              params: postdata
            })
          }}
          >
      <Post 
      user={postdata.user} 
      time={postdata.time}
      location={postdata.location}
      image={postdata.image}
      category={postdata.category}
      status={postdata.status}
      title={postdata.title}
      description={postdata.description}
      upvotes={upVotes}
      downvotes={downVotes}
      setUpvotes = {setUpvotes}
      setDownvotes = {setDownvotes}
      />
      </Pressable>
      )}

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
      upvotes={postdata.upvotes}
      downvotes={postdata.downvotes}
      />
      </Pressable>
      
      </View>

    </ScrollView>
    </View>
    </>
  );
}
