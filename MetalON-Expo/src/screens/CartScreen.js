import React, {useEffect, useMemo, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useAppContext} from '../context/AppContext';
import EmptyState from '../components/EmptyState';
import {formatCurrency} from '../utils/format';
import {Api} from '../services/api';

const CartScreen = () => {
  const {cart, cartTotal, updateQuantity, removeFromCart, clearCart} =
    useAppContext();
  const [quote, setQuote] = useState(null);
  const [isEstimating, setIsEstimating] = useState(false);
  const [estimateError, setEstimateError] = useState(null);

  useEffect(() => {
    if (!cart.length) {
      setQuote(null);
      return;
    }

    const estimate = async () => {
      setIsEstimating(true);
      setEstimateError(null);
      try {
        const data = await Api.estimateCart(cart);
        setQuote(data);
      } catch (error) {
        setEstimateError('Não foi possível calcular o frete agora.');
      } finally {
        setIsEstimating(false);
      }
    };

    estimate();
  }, [cart]);

  const totalComFrete = useMemo(() => {
    if (!quote) {
      return cartTotal;
    }
    return cartTotal + quote.frete;
  }, [cartTotal, quote]);

  if (!cart.length) {
    return (
      <EmptyState
        title="Seu carrinho está vazio"
        subtitle="Adicione itens no catálogo e eles aparecerão aqui."
      />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={item => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({item}) => (
          <View style={styles.item}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.nome}</Text>
              <Text style={styles.itemPrice}>
                {formatCurrency(item.preco)} · x{item.quantity}
              </Text>
            </View>
            <View style={styles.itemActions}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => updateQuantity(item.id, -1)}>
                <Text style={styles.quantityText}>-</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => updateQuantity(item.id, 1)}>
                <Text style={styles.quantityText}>+</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeFromCart(item.id)}>
                <Text style={styles.removeText}>Remover</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={styles.summary}>
        <View style={styles.summaryLine}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>{formatCurrency(cartTotal)}</Text>
        </View>

        <View style={styles.summaryLine}>
          <Text style={styles.summaryLabel}>Frete</Text>
          {isEstimating ? (
            <ActivityIndicator size="small" color="#0ea5e9" />
          ) : (
            <Text style={styles.summaryValue}>
              {quote ? formatCurrency(quote.frete) : '—'}
            </Text>
          )}
        </View>

        {estimateError ? (
          <Text style={styles.error}>{estimateError}</Text>
        ) : null}

        <View style={styles.totalLine}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>
            {formatCurrency(totalComFrete)}
          </Text>
        </View>

        <TouchableOpacity style={styles.checkoutButton} onPress={clearCart}>
          <Text style={styles.checkoutText}>Finalizar pedido</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  list: {
    padding: 20,
    paddingBottom: 8,
  },
  item: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#f8fafc',
    marginBottom: 12,
  },
  itemInfo: {
    marginBottom: 12,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  itemPrice: {
    fontSize: 14,
    color: '#475569',
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#0ea5e9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  quantityText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  removeButton: {
    marginLeft: 'auto',
  },
  removeText: {
    color: '#ef4444',
    fontWeight: '600',
  },
  summary: {
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#e2e8f0',
  },
  summaryLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryLabel: {
    color: '#475569',
  },
  summaryValue: {
    fontWeight: '600',
  },
  error: {
    color: '#b45309',
  },
  totalLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#16a34a',
  },
  checkoutButton: {
    backgroundColor: '#16a34a',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  checkoutText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default CartScreen;

