import { View, Text,TextInput, StyleSheet, FlatList, } from "react-native";
import { useState } from "react";
import { products } from "../../data/products";
import ProductCard from "../../components/ProductCard";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Searchsreen() {
    const [searchText, setSearchText] = useState("");
    const filteredProducts = products.filter((product) =>
      product.name.toLowerCase().includes(searchText.toLowerCase()) ||
      product.category.toLowerCase().includes(searchText.toLowerCase())
    );

    return(
        <SafeAreaView style={styles.container}>
            <Text style={styles.heading}>
                Search Products 🔍
            </Text>

            <TextInput 
               placeholder="Search Products..." 
               value={searchText}
               onChangeText={setSearchText}
               style={styles.input}
            />

            <FlatList
               data={filteredProducts}
               keyExtractor={(item) => item.id}
               numColumns={2}
               columnWrapperStyle={styles.row}
               renderItem={({ item }) => (
                <ProductCard product = {item} />
               )}
               ListEmptyComponent={
                <Text style={styles.empty}>
                    No products found
                </Text>
               }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container:{
       flex:1,
       padding:12,
       backgroundColor:"#f5f5f5"
    },
    heading:{
       fontSize:19,
       fontWeight:"bold",
       marginBottom:15
    },
    input:{
       backgroundColor:"white",
       borderWidth:1,
       borderColor:"#ddd",
       borderRadius:10,
       padding:12,
       fontSize:16,
       marginBottom:20 
    },
    row:{
       justifyContent:"space-between"
    },
    empty:{
        textAlign:"center",
        marginTop:40,
        fontSize:18,
        color:"gray"
    }
})