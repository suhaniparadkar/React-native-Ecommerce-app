import {View,Text,StyleSheet,TextInput,Pressable,ScrollView} from "react-native";
import { useState } from "react";
import { router } from "expo-router";

export default function Checkout() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>
        Checkout 🛍️
      </Text>

      
      <Text style={styles.sectionTitle}>
        Delivery Address
      </Text>

      <TextInput
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        style={styles.input}
      />

      <TextInput
        placeholder="Full Address"
        value={address}
        onChangeText={setAddress}
        multiline
        style={[styles.input, styles.addressInput]}
      />

      <TextInput
        placeholder="City"
        value={city}
        onChangeText={setCity}
        style={styles.input}
      />

      <TextInput
        placeholder="PIN Code"
        value={pincode}
        onChangeText={setPincode}
        keyboardType="numeric"
        maxLength={6}
        style={styles.input}
      />

      <Pressable style={styles.button}
      onPress={() => router.push("/order-summary")}>
        <Text style={styles.buttonText}>
          Continue
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 15,
  },

  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
  },

  addressInput: {
    height: 100,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: "black",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },

  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
});