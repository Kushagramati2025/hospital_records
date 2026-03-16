import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import api from '../api';
import { Ionicons } from '@expo/vector-icons';

export default function DashboardScreen() {
  const [stats, setStats] = useState({
    patients: 0,
    admitted: 0,
    discharged: 0,
    rooms: 0,
    doctors: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = async () => {
    try {
      const [pRes, aRes, dRes, rRes, docRes] = await Promise.all([
        api.get('/patients'),
        api.get('/admitting'),
        api.get('/discharge'),
        api.get('/rooms'),
        api.get('/doctors'),
      ]);
      setStats({
        patients: pRes.data.length,
        admitted: aRes.data.filter(a => a.ADMITTINGSTATUS === 1).length,
        discharged: dRes.data.length,
        rooms: rRes.data.length,
        doctors: docRes.data.length,
      });
    } catch (err) {
      console.log('Error fetching stats for mobile', err.message);
    }
  };

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await fetchStats();
    setRefreshing(false);
  }, []);

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <ScrollView 
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
    >
      <Text style={styles.header}>Hospital Dashboard 🏥</Text>
      <Text style={styles.subtext}>Pull to refresh live data</Text>
      
      <View style={styles.grid}>
        <StatCard title="Total Patients" value={stats.patients} icon="people" color="#0ea5e9" />
        <StatCard title="Currently Admitted" value={stats.admitted} icon="bed" color="#eab308" />
        <StatCard title="Discharged" value={stats.discharged} icon="checkmark-circle" color="#22c55e" />
        <StatCard title="Rooms / Wards" value={stats.rooms} icon="business" color="#8b5cf6" />
        <StatCard title="Physicians" value={stats.doctors} icon="medkit" color="#f43f5e" />
      </View>
    </ScrollView>
  );
}

function StatCard({ title, value, icon, color }) {
  return (
    <View style={styles.card}>
      <View style={[styles.iconBox, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={28} color={color} />
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginBottom: 4,
    marginTop: 16,
  },
  subtext: {
    color: '#94a3b8',
    marginBottom: 24,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#1e293b',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center',
  },
});
