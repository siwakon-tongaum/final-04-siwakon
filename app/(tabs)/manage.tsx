import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ItemData } from '../../constants/types';
import { deleteItem, getItems } from '../../hooks/useStorage';

export default function ManageScreen() {
  const [items, setItems] = useState<ItemData[]>([]);

  useFocusEffect(useCallback(() => { getItems().then(setItems); }, []));

  const confirmDelete = (id: string) => {
    Alert.alert('Delete place', 'Are you sure?, Do you want to delete the place?', [
      { text: 'Cancle' },
      { text: 'Confirm', onPress: async () => setItems(await deleteItem(id)), style: 'destructive' }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Delete Place</Text>
      <FlatList

        data={items}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemText}>{item.title}</Text>
            <TouchableOpacity onPress={() => confirmDelete(item.id)}>
              <Ionicons name="trash-bin" size={24} color="#FF7675" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#dbecff' },

  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#D63031' },

  item: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, backgroundColor: '#fff', borderRadius: 10, marginBottom: 10 },

  itemText: { fontSize: 16, fontWeight: '500' }
});