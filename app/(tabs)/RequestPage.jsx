import { View, Text, Pressable, Button, Image, ScrollView, Animated, Dimensions } from 'react-native'
import React, { useEffect, useRef, useState, useCallback } from 'react'
import Navbar from '../../components/Navbar'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { CameraView, useCameraPermissions } from "expo-camera";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Entypo from '@expo/vector-icons/Entypo';
import FormRequest from '../../components/FormRequest';
import SubmitPost from '../../components/SubmitPost';
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import * as Location from "expo-location";


// {user, time, location, image, category, status, title, description, upvotes, downvotes}



const RequestPage = () => {
   const router = useRouter();
  const screenWidth = Dimensions.get("window").width;
const [step, setStep] = useState(0);
const translateX = useRef(new Animated.Value(0)).current;

    const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);
  const [photoUri, setPhotoUri] = useState(null);
   const [facing, setFacing] = useState("back");
  const [showFullImage, setShowFullImage] = useState(false)

  // POST States
  const [user, setUser] = useState('Asad Qureshi')
  const [time, setTime] = useState('2/12/26')
  const [location, setLocation] = useState('Ranjhi, Jabalpur, Madhya Pradesh')
  const [image, setImage] = useState('')
  const [category, setCategory] = useState('')
  const [status, setStatus] = useState('Open')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [upvotes, setUpvotes] = useState(0)
  const [downvotes, setDownvotes] = useState(0)

  
  useFocusEffect(
    useCallback(() => {
      // reset step whenever screen is focused
      setStep(0);
    }, [])
  );
  
  
  useEffect(() => {
    Animated.timing(translateX, {
      toValue: -step * screenWidth, // slide left by screen width
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [step]);
  
  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission]);
  
  
  const timeSet = ()=>{
  const today = new Date();
  const dateString = today.toLocaleDateString(); 
  setTime(dateString)
}
  
   if (!permission) {
    // still loading
    return null;
  }
  
 if (!permission.granted) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text>No access to camera</Text>
        <Button title="Grant permission" onPress={requestPermission} />
      </View>
    );
  }
  
   const takePhoto = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      setPhotoUri(photo.uri);
      console.log(photo.uri);
      setShowFullImage(true)

    // 2. Request location permission
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      console.log("Permission to access location was denied");
      return;
    }

    // 3. Get GPS coordinates
    let currentLocation = await Location.getCurrentPositionAsync({});
    const { latitude, longitude } = currentLocation.coords;

    // 4. Reverse geocode → get address
    let [address] = await Location.reverseGeocodeAsync({
      latitude,
      longitude,
    });

    // 5. Build readable address string
    const formattedAddress = `${address.name || ""}, ${address.street || ""}, ${address.city || ""}, ${address.region || ""}, ${address.country || ""}`.replace(/, ,/g, ",");

    // 6. Save in state
    setLocation(formattedAddress);

    console.log("Photo URI:", photo.uri);
    console.log("Address:", formattedAddress);
    }
  };

    const flipCamera = () => {
    setFacing((prev) => (prev === "back" ? "front" : "back"));
  }

  // console.log("Category: ", category)
  // console.log("Title: ", title)
  // console.log("Description: ", description)
  // console.log("Image: ", photoUri)
  // console.log("User: ", user)

  // {user, time, location, image, category, status, title, description, upvotes, downvotes}
  const postData = {
    user:user,
    time:time,
    location:location,
    image:photoUri,
    category:category,
    status:status,
    title:title,
    description:description,
    upvotes:upvotes,
    downvotes:downvotes,
  }

  return (
    <>
    <Navbar/>
    <View className='bg-white flex-1'>
    <View className='flex flex-row gap-0  py-0 pb-3 items-center justify-center border-b border-b-bordergrey'>
      <View className='flex items-center'>
        <View className='rounded-full w-10 h-10 bg-primary flex justify-center items-center '>
          <Text className='text-white font-semibold text-2xl '>1</Text>
        </View>
        <Text>Snap</Text>
      </View>
      <View className='bg-primary h-1 w-24 mb-5'></View>
      <View className='flex items-center'>
        <View className='rounded-full w-10 h-10 bg-primary flex justify-center items-center '>
          <Text className='text-white font-semibold text-2xl '>2</Text>
        </View>
        <Text>Snap</Text>
      </View>
      <View className='bg-primary h-1 w-24 mb-5'></View>
      <View className='flex items-center'>
        <View className='rounded-full w-10 h-10 bg-primary flex justify-center items-center '>
          <Text className='text-white font-semibold text-2xl '>3</Text>
        </View>
        <Text>Snap</Text>
      </View>
    </View>

    <View className='changing-screen flex-1'  >
     <Animated.View
        style={{
          flexDirection: "row",
          width: screenWidth * 3, // 3 steps
          transform: [{ translateX }],
          flex:1
        }}
      >
    
    <View style={{ width: screenWidth }}>
    {!showFullImage? 
    <View className='h-[430px] m-4  rounded-xl border border-bordergrey overflow-hidden' >

    <View className='h-full rounded-xl overflow-hidden'>
    <CameraView
            style={{ flex: 1, zIndex:0 }}
            ref={cameraRef}
            facing={facing}
          />
      </View>

    <View className='bg-black/60 flex flex-row justify-between px-8 items-center absolute bottom-0 right-0 left-0 rounded-b-xl py-1'>
      <Pressable className='w-[50px] h-[50px] flex items-center justify-center '
      onPress={()=>{
        if(photoUri) return setShowFullImage(true)}
      }
      >
       {photoUri ? <Image source={{'uri':photoUri}} className='w-[45px] h-[45px] rounded-lg' />: <View className='w-[40px] h-[40px] bg-white rounded-lg' />
       }
      </Pressable>

      <Pressable className='flex flex-row justify-center py-2' onPress={takePhoto} >
        {/* <FontAwesome name="circle" size={50} color="black" className=' border rounded-full border-lightgrey' /> */}
        <View className='border-2 rounded-full border-white p-1'>
        <View className='bg-white w-16 h-16 rounded-full '/>
        </View>
      </Pressable>

      <Pressable className='h-[50px] w-[50px] flex items-center justify-center'
      onPress={flipCamera}
      >
        <MaterialIcons name="flip-camera-android" size={35} color="white" />
      </Pressable>

      </View>
      {/* {photoUri && <Text>Saved at: {photoUri}</Text>} */}
      {/* {photoUri && <Text>Saved</Text>} */}
    </View>
: (setShowFullImage && photoUri) ?
    <View className='h-[455px] p-4 rounded-xl'>
      <Image source={{'uri':photoUri}} className='w-full h-full rounded-xl'/>
      <Pressable className='absolute top-7 right-7 bg-black/50 rounded-full p-1' onPress={()=>setShowFullImage(false)}>
      <Entypo name="cross" size={32} color="white" />
      </Pressable>
    </View>
:
    <View><Text className='flex-1 text-2xl text-black font-bold text-center '>No Photo</Text></View>
    
    }
    </View>

    <View style={{ width: screenWidth }}>
      <FormRequest setCategory={setCategory} setTitle={setTitle} setDescription={setDescription} />
    </View>
    
    <View style={{ width: screenWidth }}>
      <SubmitPost photouri={photoUri} user={user} title={title} category={category} description={description} />
    </View>

    </Animated.View>
    </View>

    <View className='flex flex-row justify-center '>
    <Pressable className='rounded-full bg-primary mx-4 py-2 flex flex-row items-center justify-center gap-2 mb-4 px-8'
     onPress={() => setStep((prev) => Math.max(prev - 1, 0))}
    >
      <FontAwesome name="long-arrow-left" size={24} color="white" className='' />
      <Text className='text-white font-semibold text-lg '>Back</Text>
    </Pressable>

    {step==2?
      <Pressable className='rounded-full bg-primary mx-4 py-2 flex flex-row items-center justify-center gap-2 mb-4 px-8'
     onPress={() => {
      timeSet(); // set time first
    setTimeout(() => {
      router.replace({
        pathname: "/",
        params: { ...postData, time }, // include updated time
      });
    }, 500); // 0.5s delay for "added" feeling
    }}
    >
      <Text className='text-white font-semibold text-lg '>Submit</Text>
      <FontAwesome name="send" size={14} color="white" className='' />
    </Pressable>
    :
    <Pressable className='rounded-full bg-primary mx-4 py-2 flex flex-row items-center justify-center gap-2 mb-4 px-8'
     onPress={() => setStep((prev) => Math.min(prev + 1, 2))}
    >
      <Text className='text-white font-semibold text-lg '>Next</Text>
      <FontAwesome name="long-arrow-right" size={24} color="white" className='' />
    </Pressable>
    
  }
    </View>

    </View>
    </>
  )
}

export default RequestPage