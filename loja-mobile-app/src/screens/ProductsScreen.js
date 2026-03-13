import React, { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { getProductsByCategory } from '../services/api';
import ProductCard from '../components/ProductCard';

const MENS_CATS = ['mens-shirts', 'mens-shoes', 'mens-watches'];
const WOMENS_CATS = ['womens-bags', 'womens-dresses', 'womens-jewellery', 'womens-shoes', 'womens-watches'];

const ProductsScreen = ({ route, navigation }) => {
  const { gender } = route.params;
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const categories = gender === 'mens' ? MENS_CATS : WOMENS_CATS;
      const requests = categories.map(cat => getProductsByCategory(cat));
      const results = await Promise.all(requests);
      setProducts(results.flat());
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" color="#2ecc71" style={{ flex: 1 }} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard 
            product={item} 
            onPress={() => navigation.navigate('Details', { id: item.id })}
          />
        )}
        numColumns={2}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 5 },
});

export default ProductsScreen;