import React from 'react';
import { View, StyleSheet } from 'react-native';
import CounterDisplay from '../components/CounterDisplay';

export default function Home() {
  return (
    <View style={styles.container}>
      <CounterDisplay />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
});

