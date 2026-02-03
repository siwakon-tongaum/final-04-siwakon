import React, { useState, useCallback } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { getItems, deleteItem } from '../../hooks/useStorage';
import { CardItem } from '../../components/CardItem';
import { ItemData } from '../../constants/types';

export default function HomeScreen() {
  const [data, setData] = useState<ItemData[]>([]);

  // อัปเดตข้อมูลทุกครั้งที่หน้าจอนี้ถูกโฟกัส
  useFocusEffect(
    useCallback(() => {
      getItems().then(setData);
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>รายการทั้งหมด</Text>
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <CardItem item={item} onDelete={async (id) => setData(await deleteItem(id))} />
        )}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={styles.empty}>ไม่มีข้อมูลในขณะนี้</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F8F9FA' }, // ข้อ 8 สีมิตรต่อผู้ใช้
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  empty: { textAlign: 'center', color: '#999', marginTop: 40 }
});