import React, {useState} from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const RegisterScreen = ({navigation}) => {
  const [form, setForm] = useState({
    nome: '',
    telefone: '',
    empresa: '',
  });

  const handleChange = (field, value) => {
    setForm(current => ({...current, [field]: value}));
  };

  const handleSubmit = () => {
    if (!form.nome || !form.telefone || !form.empresa) {
      Alert.alert('Ops!', 'Preencha todas as informações para continuar.');
      return;
    }

    Alert.alert(
      'Cadastro enviado',
      'Entraremos em contato em breve. Faça login para continuar.',
      [{text: 'Ir para login', onPress: () => navigation.goBack()}],
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Crie sua conta</Text>
      <Text style={styles.subtitle}>
        Coletamos apenas o essencial para começar.
      </Text>

      <TextInput
        placeholder="Nome completo"
        placeholderTextColor="#94a3b8"
        style={styles.input}
        value={form.nome}
        onChangeText={text => handleChange('nome', text)}
      />
      <TextInput
        placeholder="Telefone"
        placeholderTextColor="#94a3b8"
        style={styles.input}
        keyboardType="phone-pad"
        value={form.telefone}
        onChangeText={text => handleChange('telefone', text)}
      />
      <TextInput
        placeholder="Empresa"
        placeholderTextColor="#94a3b8"
        style={styles.input}
        value={form.empresa}
        onChangeText={text => handleChange('empresa', text)}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 15,
    color: '#475569',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#f1f5f9',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#0f172a',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#0ea5e9',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default RegisterScreen;

