import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
} from "react-native";

import { useWishlist } from "../../context/WishlistContext";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Wishlist() {

  const {
    wishlist,
    removeFromWishlist,
  } = useWishlist();

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.heading}>
        My Wishlist ❤️
      </Text>

      {wishlist.length === 0 ? (

        <Text style={styles.empty}>
          Your wishlist is empty ❤️
        </Text>

      ) : (

        <FlatList
          data={wishlist}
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

                <Pressable
                  onPress={() =>
                    removeFromWishlist(item.id)
                  }
                >
                  <Text style={styles.remove}>
                    Remove ❤️
                  </Text>
                </Pressable>

              </View>

            </View>

          )}
        />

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
    fontSize:19,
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

  remove: {
    color: "red",
    marginTop: 12,
  },

});