import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, RefreshControl } from 'react-native';
import api from '../api';
import { Ionicons } from '@expo/vector-icons';

export default function DischargeScreen({ navigation }) {
  const [discharges, setDischarges] = useState([]);
  const [search, setSearch] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    setRefreshing(true);
    try {
      const { data } = await api.get('/discharge');
      setDischarges(data);
    } catch (err) {
      console.log('Error loading discharges', err.message);
    }
    setRefreshing(false);
  };

  useEffect(() => {
    const unsub = navigation.addListener('focus', loadData);
    return unsub;
  }, [navigation]);

  const filtered = discharges.filter(d =>
    d.FNAME?.toLowerCase().includes(search.toLowerCase()) ||
    d.LNAME?.toLowerCase().includes(search.toLowerCase()) ||
    String(d.CASENUM).includes(search)
  );

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.LNAME}, {item.FNAME}</Text>
      <Text style={styles.details}>Case #: {item.CASENUM}</Text>
      <View style={styles.dateBox}>
        <Ionicons name="calendar" size={16} color="#4ade80" />
        <Text style={styles.dateText}>Discharged: {new Date(item.DISCHARGEDDATE).toLocaleDateString()}</Text>
      </View>
      <Text style={styles.diagnosis} numberOfLines={2}>
        <Text style={{ fontWeight: 'bold' }}>Final Diagnosis:</Text> {item.FINALDIAGNOSIS}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#94a3b8" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search discharges..."
          placeholderTextColor="#94a3b8"
          value={search}
          onChangeText={setSearch}
        />
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item, i) => String(item.DISCHARGEID || i)}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadData} tintColor="#4ade80" />}
        ListEmptyComponent={<Text style={styles.empty}>No discharge records found.</Text>}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddDischarge')}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', borderRadius: 8, paddingHorizontal: 12, margin: 16, borderWidth: 1, borderColor: '#334155' },
  searchInput: { flex: 1, color: '#fff', paddingVertical: 12, paddingHorizontal: 8 },
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#334155' },
  name: { color: '#f8fafc', fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  details: { color: '#94a3b8', fontSize: 13, marginBottom: 8 },
  dateBox: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, backgroundColor: '#22c55e20', padding: 8, borderRadius: 8 },
  dateText: { color: '#4ade80', fontSize: 14, marginLeft: 8, fontWeight: 'bold' },
  diagnosis: { color: '#e2e8f0', fontSize: 14 },
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 40, fontSize: 16 },
  fab: { position: 'absolute', bottom: 24, right: 24, backgroundColor: '#22c55e', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 6 },
});
