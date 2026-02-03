import React, { useState, useCallback } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { getItems, deleteItem } from '../../hooks/useStorage';
import { ItemData } from '../../constants/types';
import { Ionicons } from '@expo/vector-icons';

export default function ManageScreen() {
  const [items, setItems] = useState<ItemData[]>([]);

  useFocusEffect(useCallback(() => { getItems().then(setItems); }, []));

  const confirmDelete = (id: string) => {
    Alert.alert('ยืนยันการลบ', 'คุณต้องการลบข้อมูลนี้ใช่หรือไม่?', [
      { text: 'ยกเลิก' },
      { text: 'ลบ', onPress: async () => setItems(await deleteItem(id)), style: 'destructive' }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>จัดการ/ลบข้อมูล</Text>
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
  container: { flex: 1, padding: 20, backgroundColor: '#FFF5F5' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#D63031' },
  item: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, backgroundColor: '#fff', borderRadius: 10, marginBottom: 10 },
  itemText: { fontSize: 16, fontWeight: '500' }
});