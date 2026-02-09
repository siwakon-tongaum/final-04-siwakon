import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ItemData } from '../../constants/types';
import { saveItem } from '../../hooks/useStorage';

export default function AddScreen() {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleSave = async () => {
    if (!title || !desc || !imageUrl) {
      Alert.alert('Fail to add!', 'Please fill out the information completely.');
      return;
    }
    const newItem: ItemData = { id: Date.now().toString(), title, desc, imageUrl };
    await saveItem(newItem);
    Alert.alert('สำเร็จ', 'บันทึกข้อมูลแล้ว');
    setTitle(''); setDesc(''); setImageUrl('');
    router.push('/'); // กลับไปหน้าแสดงข้อมูล
  };

  return (
    <View style={styles.container}>

      <Text style={styles.header}>Add new place</Text>

      <TextInput style={styles.input} placeholder="Name" value={title} onChangeText={setTitle} />

      <TextInput style={styles.input} placeholder="Discription" value={desc} onChangeText={setDesc} />

      <TextInput style={styles.input} placeholder="Photo(URL)" value={imageUrl} onChangeText={setImageUrl} />

      <TouchableOpacity style={styles.btn} onPress={handleSave}>

        <Text style={styles.btnText}>Add</Text>

      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, backgroundColor: '#dbecff' },

  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#2D3436'},

  input: { borderWidth: 1, borderColor: '#eee', padding: 15, borderRadius: 10, marginBottom: 15, backgroundColor: '#ffffff' },

  btn: { backgroundColor: '#0984E3', padding: 15, borderRadius: 10, alignItems: 'center' },

  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' }
});