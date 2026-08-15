import {View, Text, StyleSheet, Pressable} from "react-native";
import { router } from "expo-router";

export default function OrderSuccess() {
  return (
    <View style={styles.container}>

      <Text style={styles.emoji}>
        🎉
      </Text>

      <Text style={styles.heading}>
        Order Placed!
      </Text>

      <Text style={styles.message}>
        Thank you for your purchase.
      </Text>

      <Text style={styles.message}>
        Your order has been successfully placed.
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => router.replace("/(tabs)")}>
        <Text style={styles.buttonText}>
          Continue Shopping
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  emoji: {
    fontSize: 70,
    marginBottom: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: "bold",
  },

  message: {
    fontSize: 16,
    color: "gray",
    marginTop: 8,
    textAlign: "center",
  },

  button: {
    backgroundColor: "black",
    padding: 16,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: 30,
  },

  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
});