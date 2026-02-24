import {ScrollView, View, Text, TextInput, Button } from 'react-native'
import { useState } from 'react'

const Scrolls = () => {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')

  return (
    <ScrollView>
        <TextInput
            placeholder="Enter Name"
            value={name}
            onChangeText={setName}
            style={{ borderWidth: 1, marginBottom: 20 }}
        />

        <TextInput
            placeholder="Enter Email"
            value={email}
            onChangeText={setEmail}
            style={{ borderWidth: 1, marginBottom: 20 }}
        />
        <Button title="Submit" onPress={() => alert("Submitted")} />
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
        <Text>Mannem Saiteja</Text>
    </ScrollView>
  )
}

export default Scrolls