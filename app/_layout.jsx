import { Stack } from "expo-router";
import "./globals.css";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { TouchableWithoutFeedback, Keyboard, View } from "react-native";
import { CopilotProvider } from "react-native-copilot";

// const DismissKeyboard = ({ children }) => (
//   <TouchableWithoutFeedback onPress={Keyboard.dismiss} >
//      <View style={{ flex: 1 }}>{children}</View>
//   </TouchableWithoutFeedback>
// );

export default function RootLayout() {

  

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar style="dark"/>
      
      
      <Stack
      screenOptions={{
          headerStyle: { backgroundColor: "white" }, // header background
          contentStyle: { backgroundColor: "white" }, // screen background
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="PostFull" options={{ headerShown: false }} />
      </Stack>
      
    </SafeAreaView>
  );
}
