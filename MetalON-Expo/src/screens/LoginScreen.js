import React, {useState} from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {useAppContext} from '../context/AppContext';

const initialState = {
  nome: '',
  telefone: '',
};

const LoginScreen = ({navigation}) => {
  const {login} = useAppContext();
  const [form, setForm] = useState(initialState);

  const handleChange = (field, value) => {
    setForm(current => ({...current, [field]: value}));
  };

  const handleSubmit = () => {
    if (form.nome.trim().length < 2) {
      Alert.alert('Ops!', 'Informe um nome válido.');
      return;
    }

    if (form.telefone.replace(/\D/g, '').length < 10) {
      Alert.alert('Ops!', 'Informe um telefone válido.');
      return;
    }

    login({
      nome: form.nome.trim(),
      telefone: form.telefone.trim(),
      since: new Date().toISOString(),
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.card}>
        <Text style={styles.title}>MetalON</Text>
        <Text style={styles.subtitle}>Acesse sua conta</Text>

        <TextInput
          placeholder="Seu nome"
          placeholderTextColor="#94a3b8"
          style={styles.input}
          value={form.nome}
          onChangeText={text => handleChange('nome', text)}
          returnKeyType="next"
        />
        <TextInput
          placeholder="Telefone"
          placeholderTextColor="#94a3b8"
          style={styles.input}
          keyboardType="phone-pad"
          value={form.telefone}
          onChangeText={text => handleChange('telefone', text)}
          returnKeyType="send"
          onSubmitEditing={handleSubmit}
        />

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.link}
          onPress={() => navigation.navigate('Registrar')}>
          <Text style={styles.linkText}>Não tem cadastro? Criar conta</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 12,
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
  link: {
    marginTop: 8,
    alignItems: 'center',
  },
  linkText: {
    color: '#0ea5e9',
    fontWeight: '600',
  },
});

export default LoginScreen;

