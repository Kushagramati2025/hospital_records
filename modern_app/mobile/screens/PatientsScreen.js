import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, RefreshControl, Alert } from 'react-native';
import api from '../api';
import { Ionicons } from '@expo/vector-icons';

export default function PatientsScreen({ navigation }) {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const loadPatients = async () => {
    setRefreshing(true);
    try {
      const { data } = await api.get('/patients');
      setPatients(data);
    } catch (err) {
      Alert.alert('Error', 'Could not load patients');
    }
    setRefreshing(false);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadPatients);
    return unsubscribe;
  }, [navigation]);

  const filtered = patients.filter(p =>
    p.FNAME.toLowerCase().includes(search.toLowerCase()) ||
    p.LNAME.toLowerCase().includes(search.toLowerCase()) ||
    String(p.CASENUM).includes(search)
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.LNAME}, {item.FNAME} {item.MNAME ? item.MNAME.charAt(0) + '.' : ''}</Text>
        <Text style={styles.detail}>Case #: <Text style={styles.bold}>{item.CASENUM}</Text></Text>
        <Text style={styles.detail}>{item.GENDER} · {item.CIVILSTAT}</Text>
        {item.ADDRESS ? <Text style={styles.detail} numberOfLines={1}>📍 {item.ADDRESS}</Text> : null}
      </View>
      <View style={[styles.badge, { backgroundColor: item.ADMITTED ? '#0ea5e920' : '#1e293b' }]}>
        <Text style={[styles.badgeText, { color: item.ADMITTED ? '#38bdf8' : '#94a3b8' }]}>
          {item.ADMITTED ? '🏥 Admitted' : 'Registered'}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#94a3b8" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or case #..."
            placeholderTextColor="#94a3b8"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => String(item.CASENUM)}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadPatients} tintColor="#38bdf8" />}
        ListEmptyComponent={<Text style={styles.empty}>No patients found.</Text>}
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddPatient')}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  searchRow: { padding: 12, paddingBottom: 0 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#1e293b', borderRadius: 10, paddingHorizontal: 12,
    borderWidth: 1, borderColor: '#334155', marginBottom: 8,
  },
  searchInput: { flex: 1, color: '#fff', paddingVertical: 12, paddingLeft: 8 },
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#1e293b', padding: 16, borderRadius: 12,
    marginBottom: 10, borderWidth: 1, borderColor: '#334155',
  },
  name: { color: '#f8fafc', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  detail: { color: '#94a3b8', fontSize: 13, marginBottom: 2 },
  bold: { color: '#e2e8f0', fontWeight: '600' },
  badge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, alignItems: 'center' },
  badgeText: { fontSize: 12, fontWeight: 'bold' },
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 40, fontSize: 16 },
  fab: {
    position: 'absolute', bottom: 24, right: 24,
    backgroundColor: '#0ea5e9', width: 60, height: 60, borderRadius: 30,
    justifyContent: 'center', alignItems: 'center',
    elevation: 6, shadowColor: '#000', shadowOpacity: 0.3, shadowOffset: { width: 0, height: 4 },
  },
});
