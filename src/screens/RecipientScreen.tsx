import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants';

export default function RecipientScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recipient Screen</Text>
      <Text style={styles.subtitle}>Coming soon...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textLight,
    marginTop: 10,
  },
});
