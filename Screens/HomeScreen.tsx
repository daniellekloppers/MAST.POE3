import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { MenuContext } from './Context/MenuContext';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const getCourseStyle = (course: string) => {
  switch (course) {
    case 'starter': return { backgroundColor: '#FEF3C7' };
    case 'main': return { backgroundColor: '#C7E8FE' };
    case 'dessert': return { backgroundColor: '#EBD5FE' };
    case 'drink': return { backgroundColor: '#C6F6D5' };
    default: return {};
  }
};

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { menuItems, removeItem } = useContext(MenuContext);

  const averagePrice = menuItems.length
    ? (menuItems.reduce((sum, i) => sum + i.price, 0) / menuItems.length).toFixed(2)
    : '0.00';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍽️ Restaurant Menu</Text>

      <FlatList
        data={menuItems}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={[styles.menuItem, getCourseStyle(item.course)]}>
            <Text style={styles.menuItemName}>{item.name}</Text>
            <Text>{item.description}</Text>
            <Text>{item.course.toUpperCase()} - R{item.price}</Text>
            <TouchableOpacity onPress={() => removeItem(item.id)}>
              <Text style={{ color: 'red' }}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Text style={{ textAlign: 'center', marginTop: 10 }}>Average Price: R{averagePrice}</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('AddItem')}>
        <Text style={styles.buttonText}>➕ Add Item</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Filter')}>
        <Text style={styles.buttonText}>🔍 Filter</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Changelog')}>
        <Text style={styles.buttonText}>📝 Changelog</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  menuItem: { padding: 12, borderRadius: 10, marginBottom: 10 },
  menuItemName: { fontWeight: 'bold', fontSize: 16 },
  button: { backgroundColor: '#2ecc71', padding: 12, borderRadius: 10, marginTop: 10 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});
