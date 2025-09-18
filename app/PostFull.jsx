import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  Platform,
} from "react-native";
import React, { useRef, useState } from "react";
import Post from "../components/Post";
import Navbar from "../components/Navbar";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { KeyboardAvoidingView } from "react-native";
import { useLocalSearchParams } from "expo-router";

const PostFull = () => {
  const postdata = useLocalSearchParams()
  const [input, setInput] = useState("");
  const [commentUser, setCommentUser] = useState("");
  const [comments, setComments] = useState([]);



  console.log("input: ", input);
  const addComment = () => {
    if (input == "") return;
    setComments((prev) => [
      ...prev,
      { id: Date.now(), user: commentUser, message: input },
    ]);
    setInput("");
  };

  return (
    <>
      <Navbar />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={40} // adjust for header/navbar height
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 10 }}
          keyboardShouldPersistTaps="handled"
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
      upvotes={postdata.upvotes}
      downvotes={postdata.downvotes}
      />

          <View className="px-7 py-5 flex gap-6 border-t border-y-bordergrey">
            {comments.length>0? comments.map((comment) => (

              <Comment key={comment.id} message={comment.message} />
            ))
            :
            <View className='py-2'><Text className='text-center text-xl text-lightgrey'>No Comments Added</Text></View>
        }
          </View>
        </ScrollView>

        <View className="border-t border-y-bordergrey px-6 py-3">
          {/* <Text className="mb-1">Comment</Text> */}
          <View className="flex flex-row gap-3 items-center">
            <TextInput
              placeholder="Add Comment"
              className="flex-1 border border-bordergrey rounded-xl px-3"
              value={input}
              onChangeText={setInput}
            />
            <Pressable onPress={() => addComment()}>
              <MaterialIcons name="add" size={30} color="black" />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </>
  );
};

const Comment = ({ message }) => {
  return (
    <View className="">
      <View className="flex flex-row items-start gap-2">
        <View className="bg-blue-200 p-2 rounded-full">
          <FontAwesome5 name="user-alt" size={13} color="black" />
        </View>
        <View>
        <Text className="font-medium">Asad Qureshi</Text>
      <Text className="">{message}</Text>
        </View>
      </View>

    </View>
  );
};

export default PostFull;
