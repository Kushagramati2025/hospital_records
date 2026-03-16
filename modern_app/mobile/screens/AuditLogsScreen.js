import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, RefreshControl } from 'react-native';
import api from '../api';

export default function AuditLogsScreen() {
  const [logs, setLogs] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    setRefreshing(true);
    try { const { data } = await api.get('/audit'); setLogs(data); }
    catch (e) {}
    setRefreshing(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={logs}
        keyExtractor={(item, i) => String(item.LOGID || i)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.action}>{item.ACTION}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={styles.user}>👤 {item.USER_NAME}</Text>
              <Text style={styles.time}>{new Date(item.TIMESTAMP).toLocaleString()}</Text>
            </View>
          </View>
        )}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor="#94a3b8" />}
        ListEmptyComponent={<Text style={styles.empty}>No audit logs found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  card: { backgroundColor: '#1e293b', padding: 14, borderRadius: 10, marginBottom: 8, borderWidth: 1, borderColor: '#334155' },
  action: { color: '#e2e8f0', fontSize: 14, marginBottom: 6 },
  user: { color: '#94a3b8', fontSize: 12 },
  time: { color: '#64748b', fontSize: 12 },
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 40, fontSize: 16 },
});
