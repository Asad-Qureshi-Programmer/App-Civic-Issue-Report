import { View, Text, TextInput } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Dropdown } from "react-native-element-dropdown";

const data = [
  { label: "Potholes", value: "potholes" },
  { label: "Water Issue", value: "water-issue" },
  { label: "Drainage Issue", value: "drainage-issue" },
  { label: "Tree Fall", value: "tree-fall" },
  { label: "Garbage", value: "garbage" },
  { label: "Public Toilet", value: "public-toilet" },
  { label: "Broken Footpath", value: "broken-footpath" },
  { label: "Traffic Signal", value: "traffic-signal" },
  { label: "Stray Animals", value: "stray-animals" },
  { label: "Power Outage", value: "power-outage" },
];

const FormRequest = ({setCategory, setTitle, setDescription}) => {
    
    const [title, settitle] = useState('')
    const [description, setdescription] = useState('')
    const [value, setValue] = useState(null);
    
    useEffect(() => {
      setCategory(value)
    
      
    }, [value])
    

  return (
    <View className='m-6 flex gap-7 mt-8'>
      <View>
        <Text className='font-semibold mb-1'>Category</Text>
        <View className='border border-lightgrey rounded-lg py-3 px-3'>
        <Dropdown
        className="h-12 border border-gray-300 rounded-lg px-3 bg-white"
        placeholderStyle={{ color: "#9ca3af", fontSize: 16 }} // Tailwind gray-400
        selectedTextStyle={{ color: "#111827", fontSize: 16 }} // Tailwind gray-900
        data={data}
        labelField="label"
        valueField="value"
        placeholder="Select option"
        value={value}
        onChange={(item) => setValue(item.value)}
      />
      </View>
        
      </View>
      <View>
        <Text className='font-semibold mb-1 '>Title</Text>
        <TextInput className='border border-lightgrey px-3 py-3 rounded-lg text-lg' placeholder='i.e. potholes on the road' 
        // value={title}
        onChangeText={setTitle}
        />
      </View>

      <View>
        <Text className='font-semibold mb-1 '>Description</Text>
        <TextInput className='border border-lightgrey px-3 py-3 rounded-lg text-lg' placeholder='i.e. potholes on the road'  
        multiline={true}      // enables multiple lines
        numberOfLines={4}     // shows 4 lines by default
        textAlignVertical="top" // makes text start at the top

        // value={description}
        onChangeText={setDescription}
        />

      </View>
      
    </View>
  )
}

export default FormRequest