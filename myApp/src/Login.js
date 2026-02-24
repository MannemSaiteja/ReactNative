import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import axios from "axios";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const Loggedin = () => {

    axios.post("http://10.154.242.53:5000/login", {
      email: email,
      password: password
    })
    .then(response => {
      if(response.data.success) {
        Alert.alert("Success", "Login successful");
      }
      else {
        Alert.alert("Error", "Login failed - " + response.data.message);
        console.log(response.data);
      }
      
    })
    .catch(error => {

      Alert.alert("Error", "Signup failed - " + error);

      console.log(error);

    });
  }
  

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Enter Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Enter Password"
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={Loggedin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 28, marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  button: { backgroundColor: "blue", padding: 15 },
  buttonText: { color: "white", textAlign: "center" }
});