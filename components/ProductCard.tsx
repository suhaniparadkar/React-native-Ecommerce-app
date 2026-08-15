import {View, Text, Pressable, Image, StyleSheet} from "react-native";
import { Product } from "../data/products";
import { router } from "expo-router";

type Props = {
    product: Product;
};

export default function ProductCard({ product } : Props){
    return(
        <Pressable 
            style={styles.card}
            onPress={() => router.push(`/product/${product.id}`)}>    
            <Image 
              source={{uri: product.image}}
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
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card:{
       width:"50%",
       backgroundColor:"white",
       padding:10,
       borderRadius:10,
       marginBottom:15
    },
    image:{
        width:"100%",
        height:160,
        borderRadius:8,
    },
    name:{
        fontSize:16,
        fontWeight:"bold",
        marginTop:8,
    },
    category:{
        color:"gray",
        marginTop:4,
    },
    price:{
        fontSize:17,
        fontWeight:"bold",
        marginTop:5
    },
});