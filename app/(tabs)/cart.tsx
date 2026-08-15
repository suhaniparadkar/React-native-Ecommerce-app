import {View,Text,StyleSheet,FlatList,Pressable,Image} from "react-native";
import { useCart } from "../../context/CartContext";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function Cart() {
const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,0);

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.heading}>
        My Cart 🛒
      </Text>

      {cart.length === 0 ? (

        <Text style={styles.empty}>
          Your cart is empty 😔
        </Text>

      ) : (

        <>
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

                  <Text style={styles.price}>
                    ₹{item.price}
                  </Text>

                  
                  <View style={styles.quantityRow}>

                    <Pressable
                      onPress={() =>
                        decreaseQuantity(item.id)
                      }
                      style={styles.quantityButton}
                    >
                      <Text style={styles.buttonText}>
                        −
                      </Text>
                    </Pressable>

                    <Text style={styles.quantity}>
                      {item.quantity}
                    </Text>

                    <Pressable
                      onPress={() =>
                        increaseQuantity(item.id)
                      }
                      style={styles.quantityButton}
                    >
                      <Text style={styles.buttonText}>
                        +
                      </Text>
                    </Pressable>

                  </View>

                  
                  <Pressable
                    onPress={() =>
                      removeFromCart(item.id)
                    }
                  >
                    <Text style={styles.remove}>
                      Remove
                    </Text>
                  </Pressable>

                </View>

              </View>

            )}
          />

      
          <View style={styles.bottom}>

            <Text style={styles.total}>
              Total: ₹{total}
            </Text>

            <Pressable style={styles.checkout}
                onPress={() => router.push("/checkout")}>
            <Text style={styles.checkoutText}>
                 Checkout
            </Text>
            </Pressable>

          </View>
        </>

      )}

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
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 20,
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 18,
    color: "gray",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },

  info: {
    flex: 1,
    marginLeft: 15,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },

  price: {
    fontSize: 16,
    marginTop: 5,
  },

  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  quantityButton: {
    backgroundColor: "#eee",
    width: 35,
    height: 35,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    fontSize: 22,
    fontWeight: "bold",
  },

  quantity: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 15,
  },

  remove: {
    color: "red",
    marginTop: 8,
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

  checkout: {
    backgroundColor: "black",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  checkoutText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },

});
