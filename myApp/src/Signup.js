import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from "react-native";

import axios from "axios";

const Signup = ({navigation}) => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  const handleSignup = () => {

    axios.post("http://10.154.242.53:5000/users", {
      name: name,
      email: email,
      phone: phone,
      password: password
    })
    .then(response => {

      Alert.alert("Success", "Signup successful you can login now");
      navigation.navigate("Login");
      console.log(response.data);

    })
    .catch(error => {

      Alert.alert("Error", "Signup failed - " + error);

      console.log(error);

    });

  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Signup</Text>

      <TextInput
        placeholder="Enter Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Enter Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Enter Phone number"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
      />

      <TextInput
        placeholder="Enter Password"
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSignup}
      >
        <Text style={styles.buttonText}>Signup</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.loginText}>
          Already Signed up? <Text style={styles.loginLink}>Login here</Text>
        </Text>
      </TouchableOpacity>

    </View>
  );
};

export default Signup;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff"
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center"
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 15,
    borderRadius: 8
  },

  button: {
    backgroundColor: "#28A745",
    padding: 15,
    borderRadius: 8,
    alignItems: "center"
  },

  buttonText: {
    color: "#fff",
    fontSize: 18
  },

  loginText: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 16
  },

  loginLink: {
    color: "blue",
    fontWeight: "bold"
  }

});