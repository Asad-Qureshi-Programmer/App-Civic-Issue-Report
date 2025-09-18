import { View, Text, Switch, Image, ScrollView } from "react-native";
import React, { useState } from "react";

const SubmitPost = ({ photouri, user, title, category, description }) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);
  return (
    <>
      <View className="">
        <View className="px-6 py-3 border-b border-bordergrey flex flex-row items-center justify-between">
          <Text className=" text-xl">Post Anonymously</Text>

          <Switch
            trackColor={{ false: "#767577", true: "#1565C0" }} // background
            thumbColor={isEnabled ? "#ffffff" : "#f4f3f4"} // circle
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitch} // called when toggled
            value={isEnabled} // controlled state
          />
        </View>

        <View className="m-8 border border-bordergrey rounded-3xl ">
          <View className="flex flex-row">
            <Image
              source={{ uri: photouri }}
              className="h-full w-40 rounded-tl-3xl"
            />

            <View className="m-4 gap-3">
              <View>
                <Text className="text-lightgrey ">Posted By:</Text>
                <Text className="text-lg w-40 font-medium text-dark">
                  {user}
                </Text>
              </View>
              <View>
                <Text className="text-lightgrey ">Title</Text>
                <ScrollView style={{maxHeight:50}}>
                <Text className="text-lg w-40 font-medium text-dark overflow-y-auto"
                
                >
                  {title}
                </Text>
                </ScrollView>
              </View>

                <View>
              <Text className="text-lightgrey ">Category</Text>
              {/* <Text className='self-start bg-dark text-white px-3 rounded-full text-sm py-1 '>Potholes</Text> */}
              <Text className="text-lg w-40 font-medium text-dark">
                {category}
              </Text>
              </View>
            </View>
          </View>

          <View className=" border-t border-y-bordergrey p-4">
            <Text className="text-lightgrey mb-1">Description</Text>
            <ScrollView style={{maxHeight:70}}>
            <Text className="text-lg ">{description}
            </Text>
            </ScrollView>
          </View>
        </View>
      </View>
    </>
  );
};

export default SubmitPost;
