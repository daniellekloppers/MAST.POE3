import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const ChangelogScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Change Log</Text>
      <Text>✅ Improved UI</Text>
      <Text>✅ Added Add Item functionality</Text>
      <Text>✅ Average price calculation</Text>
      <Text>✅ Filter screen placeholder</Text>
      <Text>✅ Changelog screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
});
