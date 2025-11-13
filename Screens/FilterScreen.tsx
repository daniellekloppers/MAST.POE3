import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const FilterScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Filter Menu</Text>
      <Text>Filter logic placeholder – you can implement by course or price.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
});
