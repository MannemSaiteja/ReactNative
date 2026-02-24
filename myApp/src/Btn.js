import { View, Text, Button } from 'react-native'
import React from 'react'


const App = () => {
  return (
    alert('Button Pressed!')
  )
}

const Btn = () => {
  return (
    <View>
      <Text>Button Component</Text>
      <Button
      title='Click the button'
      onPress={App}
      />
    </View>
  )
}

export default Btn