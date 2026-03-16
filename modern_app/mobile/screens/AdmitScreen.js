import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, RefreshControl, Alert } from 'react-native';
import api from '../api';
import { Ionicons } from '@expo/vector-icons';

export default function AdmitScreen({ navigation }) {
  const [admissions, setAdmissions] = useState([]);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    setRefreshing(true);
    try {
      const { data } = await api.get('/admitting');
      setAdmissions(data.filter(a => a.ADMITTINGSTATUS === 1));
    } catch (err) {
      Alert.alert('Error', 'Could not load admissions');
    }
    setRefreshing(false);
  };

  useEffect(() => {
    const unsub = navigation.addListener('focus', loadData);
    return unsub;
  }, [navigation]);

  const filtered = admissions.filter(a =>
    a.FNAME?.toLowerCase().includes(search.toLowerCase()) ||
    a.LNAME?.toLowerCase().includes(search.toLowerCase()) ||
    String(a.CASENUM).includes(search)
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.LNAME}, {item.FNAME}</Text>
      <Text style={styles.detail}>Case #: <Text style={styles.bold}>{item.CASENUM}</Text></Text>
      <View style={styles.roomRow}>
        <Ionicons name="bed" size={16} color="#38bdf8" />
        <Text style={styles.roomText}>{item.RNAME} — Bed {item.BEDNUM} — Stn {item.STATION}</Text>
      </View>
      <Text style={styles.detail}>👨‍⚕️ {item.DOCNAME}</Text>
      <Text style={styles.detail}>📋 {item.ADMITTINGDIAGNOSIS}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#94a3b8" />
          <TextInput style={styles.searchInput} placeholderTextColor="#94a3b8"
            placeholder="Search admissions..." value={search} onChangeText={setSearch} />
        </View>
      </View>
      <FlatList
        data={filtered}
        keyExtractor={item => String(item.ADMITTINGID)}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadData} tintColor="#38bdf8" />}
        ListEmptyComponent={<Text style={styles.empty}>No active admissions found.</Text>}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddAdmit')}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  searchRow: { padding: 12, paddingBottom: 0 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', borderRadius: 10, paddingHorizontal: 12, borderWidth: 1, borderColor: '#334155', marginBottom: 8 },
  searchInput: { flex: 1, color: '#fff', paddingVertical: 12, paddingLeft: 8 },
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#334155' },
  name: { color: '#f8fafc', fontSize: 17, fontWeight: 'bold', marginBottom: 4 },
  detail: { color: '#94a3b8', fontSize: 13, marginBottom: 4 },
  bold: { color: '#e2e8f0', fontWeight: '600' },
  roomRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0ea5e915', padding: 8, borderRadius: 8, marginBottom: 6 },
  roomText: { color: '#38bdf8', fontSize: 13, fontWeight: 'bold', marginLeft: 6 },
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 40, fontSize: 16 },
  fab: { position: 'absolute', bottom: 24, right: 24, backgroundColor: '#eab308', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 6 },
});
