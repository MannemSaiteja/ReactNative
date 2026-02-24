import { View, Text, FlatList } from 'react-native'
import React from 'react'

const Flatlst = () => {

    const x = [
        {id: '1', name: 'Mannem Saiteja'},
        {id: '2', name: 'Mannem Niteesh'},
        {id: '3', name: 'Mannem Sanjay'},
        {id: '5', name: 'Mannem'},
    ]
  return (
    <View style={{ flex: 1, paddingTop: 40 }}>
        <FlatList
            data={x}
            renderItem={
                ({item}) => (
                    <Text style={{ fontSize: 20, margin: 10 }}>{item.name}</Text>
                )
            }  
            // keyExtractor={(item) => item.id}
        />
    </View>
  )
}

export default Flatlst