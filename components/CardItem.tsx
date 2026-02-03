import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ItemData } from '../constants/types';

export const CardItem = ({ item, onDelete }: { item: ItemData, onDelete: (id: string) => void }) => (
  <View style={styles.card}>
    <Image source={{ uri: item.imageUrl }} style={styles.img} />
    <View style={styles.info}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.desc}>{item.desc}</Text>
    </View>
    <TouchableOpacity onPress={() => onDelete(item.id)}>
      <Ionicons name="trash-outline" size={24} color="#FF5252" />
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  card: { flexDirection: 'row', padding: 15, backgroundColor: '#fff', borderRadius: 12, marginBottom: 10, alignItems: 'center', elevation: 2 },
  img: { width: 60, height: 60, borderRadius: 10, marginRight: 15 },
  info: { flex: 1 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#333' }, // ข้อ 9 ลำดับอักษร
  desc: { fontSize: 14, color: '#777' }
});