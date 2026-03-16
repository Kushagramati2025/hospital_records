import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const modules = [
  { name: 'Rooms', icon: 'business', color: '#8b5cf6', screen: 'Rooms' },
  { name: 'Physicians', icon: 'medkit', color: '#f43f5e', screen: 'Physicians' },
  { name: 'Newborn', icon: 'happy', color: '#f59e0b', screen: 'Newborn' },
  { name: 'Diagnosis', icon: 'document-text', color: '#06b6d4', screen: 'Diagnosis' },
  { name: 'Billing', icon: 'cash', color: '#22c55e', screen: 'Billing' },
  { name: 'Reports', icon: 'bar-chart', color: '#0ea5e9', screen: 'Reports' },
  { name: 'Audit Logs', icon: 'list', color: '#94a3b8', screen: 'AuditLogs' },
  { name: 'Users', icon: 'people', color: '#6366f1', screen: 'ManageUsers' },
];

export default function MoreScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.header}>More Modules</Text>
      <Text style={styles.sub}>Manage hospital records</Text>
      <View style={styles.grid}>
        {modules.map(m => (
          <TouchableOpacity key={m.name} style={styles.card} onPress={() => navigation.navigate(m.screen)}>
            <View style={[styles.iconBox, { backgroundColor: m.color + '25' }]}>
              <Ionicons name={m.icon} size={30} color={m.color} />
            </View>
            <Text style={styles.name}>{m.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: { fontSize: 26, fontWeight: 'bold', color: '#f8fafc', marginTop: 10, marginBottom: 4 },
  sub: { color: '#94a3b8', marginBottom: 24, fontSize: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { width: '47%', backgroundColor: '#1e293b', borderRadius: 14, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  iconBox: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  name: { color: '#e2e8f0', fontWeight: 'bold', fontSize: 15, textAlign: 'center' },
});
