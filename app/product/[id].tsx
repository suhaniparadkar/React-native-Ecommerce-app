import { useLocalSearchParams, router } from "expo-router";
import {View,Text,StyleSheet,Image,Pressable} from "react-native";
import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

export default function ProductDetails() {
  
  const { id } = useLocalSearchParams();

  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === id
  );

  const {
  addToWishlist,
  removeFromWishlist,
  isInWishlist,
  } = useWishlist();

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Product not found</Text>
      </View>
    );
  }

  const favorite = isInWishlist(product.id);
  
  return (
    <View style={styles.container}>

      <Image
        source={{ uri: product.image }}
        style={styles.image}
      />

      <Text style={styles.name}>
        {product.name}
      </Text>

      <Text style={styles.category}>
        {product.category}
      </Text>

      <Text style={styles.price}>
        ₹{product.price}
      </Text>

      <Text style={styles.description}>
        {product.description}
      </Text>

      <Pressable
        style={styles.button}
        onPress={() => {
          addToCart(product);
          router.push("/cart");
        }}>
        <Text style={styles.buttonText}>
          Add to Cart 🛒
        </Text>
      </Pressable>

      <Pressable
  style={styles.wishlistButton}
  onPress={() => {

    if (favorite) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }

  }}
>
  <Text style={styles.wishlistText}>
    {favorite
      ? "❤️ Remove from Wishlist"
      : "♡ Add to Wishlist"}
  </Text>
</Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },

  image: {
    width: "100%",
    height: 350,
    borderRadius: 15,
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 20,
  },

  category: {
    fontSize: 16,
    color: "gray",
    marginTop: 5,
  },
  price: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
  },
  description: {
    fontSize: 16,
    color: "#555",
    marginTop: 15,
    lineHeight: 24,
  },
  button: {
    backgroundColor: "black",
    padding: 15,
    borderRadius: 10,
    marginTop: 25,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },
  wishlistButton: {
  borderWidth: 1,
  borderColor: "black",
  padding: 15,
  borderRadius: 10,
  marginTop: 10,
  alignItems: "center",
},
wishlistText: {
  fontSize: 17,
  fontWeight: "bold",
}
});