import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import api from '../api';

export default function ReportsScreen() {
  const [mode, setMode] = useState('admitted'); 
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const { TouchableOpacity } = require('react-native');

  const load = async () => {
    setRefreshing(true);
    try {
      const { data: d } = await api.get(`/report/${mode}`);
      setData(d);
    } catch (e) {}
    setRefreshing(false);
  };

  useEffect(() => { load(); }, [mode]);

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        <TouchableOpacity style={[styles.tab, mode === 'admitted' && styles.tabActive]} onPress={() => setMode('admitted')}>
          <Text style={[styles.tabText, mode === 'admitted' && { color: '#fff' }]}>🏥 Admitted</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab, mode === 'discharged' && styles.tabActive]} onPress={() => setMode('discharged')}>
          <Text style={[styles.tabText, mode === 'discharged' && { color: '#fff' }]}>✅ Discharged</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item, i) => String(item.CASENUM) + i}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.LNAME}, {item.FNAME}</Text>
            <Text style={styles.detail}>Case #: {item.CASENUM} · {item.GENDER}</Text>
            {mode === 'admitted' ? (
              <>
                <Text style={styles.detail}>📅 {new Date(item.DATEADMIT).toLocaleDateString()}</Text>
                <Text style={styles.detail}>🩺 {item.ADMITTINGDIAGNOSIS}</Text>
                <Text style={styles.detail}>🏪 {item.RNAME}</Text>
              </>
            ) : (
              <>
                <Text style={styles.detail}>📅 Discharged: {new Date(item.DISCHARGEDDATE).toLocaleDateString()}</Text>
                <Text style={styles.detail}>🩺 {item.FINALDIAGNOSIS}</Text>
              </>
            )}
          </View>
        )}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor="#0ea5e9" />}
        ListEmptyComponent={<Text style={styles.empty}>No records found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  tabs: { flexDirection: 'row', margin: 16, borderRadius: 10, overflow: 'hidden', borderWidth: 1, borderColor: '#334155' },
  tab: { flex: 1, padding: 12, alignItems: 'center', backgroundColor: '#1e293b' },
  tabActive: { backgroundColor: '#0ea5e9' },
  tabText: { color: '#94a3b8', fontWeight: 'bold', fontSize: 14 },
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#334155' },
  name: { color: '#f8fafc', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  detail: { color: '#94a3b8', fontSize: 13, marginBottom: 3 },
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 40, fontSize: 16 },
});
