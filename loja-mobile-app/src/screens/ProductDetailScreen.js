import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { getProductById } from '../services/api';

const ProductDetailScreen = ({ route }) => {
  const { id } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      const data = await getProductById(id);
      setProduct(data);
      setLoading(false);
    };
    fetchDetail();
  }, [id]);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} />;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{product.title}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.discount}>{product.discountPercentage}% OFF</Text>
        </View>
        <Text style={styles.description}>{product.description}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 300, resizeMode: 'contain' },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 10 },
  price: { fontSize: 22, color: '#2ecc71', fontWeight: 'bold', marginRight: 10 },
  discount: { fontSize: 16, color: '#e74c3c', fontWeight: 'bold' },
  description: { fontSize: 16, color: '#666', lineHeight: 24, marginTop: 15 },
});

export default ProductDetailScreen;