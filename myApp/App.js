import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import First from  './src/First';
import TxtInpt from './src/TxtInpt';
import Btn from './src/Btn';
import Flatlst from './src/Flatlst';
import Scrolls from './src/Scrolls';
import Signup from './src/Signup';
import Login from './src/Login';

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

export default function App() {
  // return (
  //   <View style={styles.container}>
  //     <Text>Welcome Mannem Saiteja to react native expo</Text>
  //     <StatusBar style="auto" />
  //     {/* <First />
  //     <TxtInpt />
  //     <Btn />
  //     <Flatlst /> */}
  //     {/* <Scrolls /> */}
  //     <Signup />
  //     {/* <Login /> */}
  //   </View>
  // );
  return (

    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen
          name="Signup"
          component={Signup}
        />

        <Stack.Screen
          name="Login"
          component={Login}
        />

      </Stack.Navigator>

    </NavigationContainer>

  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    // justifyContent: 'center',
    paddingTop: 50,
  },
});


