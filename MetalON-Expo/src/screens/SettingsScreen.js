import React, {useState} from 'react';
import {StyleSheet, Switch, Text, View} from 'react-native';

const SettingsScreen = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.item}>
        <View>
          <Text style={styles.title}>Notificações</Text>
          <Text style={styles.subtitle}>Receba alertas de promoções</Text>
        </View>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{false: '#94a3b8', true: '#0ea5e9'}}
        />
      </View>
      <View style={styles.item}>
        <View>
          <Text style={styles.title}>Modo escuro</Text>
          <Text style={styles.subtitle}>Em breve</Text>
        </View>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{false: '#94a3b8', true: '#0ea5e9'}}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 20,
  },
  item: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  subtitle: {
    color: '#475569',
  },
});

export default SettingsScreen;

