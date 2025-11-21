import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

const AboutScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Sobre a MetalON</Text>
    <Text style={styles.paragraph}>
      Simplificamos a compra de EPIs para equipes industriais. Este app foi
      redesenhado para focar no essencial: catálogo, carrinho e contato rápido.
    </Text>
    <Text style={styles.paragraph}>
      O catálogo consome um back-end em Python (FastAPI) com dados em memória.
      Você pode evoluir facilmente para conectar ao seu ERP.
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
  },
  paragraph: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
    marginTop: 12,
  },
});

export default AboutScreen;

