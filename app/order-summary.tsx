import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
} from "react-native";

import { router } from "expo-router";
import { useCart } from "../context/CartContext";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OrderSummary() {
  const { cart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.heading}>
        Order Summary 🛍️
      </Text>

      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <Image
              source={{ uri: item.image }}
              style={styles.image}
            />

            <View style={styles.info}>

              <Text style={styles.name}>
                {item.name}
              </Text>

              <Text style={styles.quantity}>
                Quantity: {item.quantity}
              </Text>

              <Text style={styles.price}>
                ₹{item.price * item.quantity}
              </Text>

            </View>

          </View>
        )}
      />

      <View style={styles.bottom}>

        <Text style={styles.total}>
          Total: ₹{total}
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.push("/order-success")}
        >
          <Text style={styles.buttonText}>
            Place Order
          </Text>
        </Pressable>

      </View>

    </SafeAreaView>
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
    marginBottom: 20,
  },

  card: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },

  image: {
    width: 90,
    height: 90,
    borderRadius: 10,
  },

  info: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "center",
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },

  quantity: {
    marginTop: 5,
    color: "gray",
  },

  price: {
    fontSize: 17,
    fontWeight: "bold",
    marginTop: 5,
  },

  bottom: {
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 15,
  },

  total: {
    fontSize: 22,
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "black",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
});