import React, {useCallback, useEffect, useState} from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useAppContext} from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import {Api} from '../services/api';
import {FALLBACK_PRODUCTS} from '../data/products';

const CatalogScreen = () => {
  const {addToCart} = useAppContext();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await Api.getProducts();
      setProducts(data);
    } catch (err) {
      console.warn('Falha ao buscar produtos, exibindo fallback', err);
      setProducts(FALLBACK_PRODUCTS);
      setError('Mostrando catálogo offline.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={loadProducts} />
      }>
      <Text style={styles.title}>Catálogo</Text>
      <Text style={styles.subtitle}>
        Escolha os itens e adicione ao carrinho. Tudo simples e rápido.
      </Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#0ea5e9" />
        </View>
      ) : (
        products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onPress={() => addToCart(product)}
          />
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 15,
    color: '#475569',
    marginBottom: 16,
  },
  error: {
    color: '#b45309',
    fontWeight: '600',
    marginBottom: 8,
  },
  loading: {
    marginTop: 32,
    alignItems: 'center',
  },
});

export default CatalogScreen;

