import { products } from "../../data/products";
import ProductCard from "../../components/ProductCard";
import {View, StyleSheet, Text, FlatList} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.heading}>
        My Store 
      </Text>
      
      <Text style={styles.subHeading}>
        Find your favorite products
      </Text>

      <FlatList
        data={products}
        keyExtractor={(item)=>item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({item})=> (
          <ProductCard product={item} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:15,
    backgroundColor:"#f5f5f5",
  },
  heading:{
    fontSize:19,
    fontWeight:"bold",
  },
  subHeading:{
    fontSize:16,
    color:"gray",
    marginBottom:20
  },
  row:{
    justifyContent:"space-between",
  },
});
