import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  FlatList, Alert, ActivityIndicator, ScrollView, RefreshControl
} from 'react-native';
import api from '../api';
import { Ionicons } from '@expo/vector-icons';

const EMPTY = { name: '', user_name: '', pass: '', type: 'Administrator' };

const ROLE_COLORS = {
  'Administrator': { bg: '#EDE9FE', color: '#6D28D9' },
  'ER': { bg: '#FEE2E2', color: '#991B1B' },
  'Station 1': { bg: '#D1FAE5', color: '#065F46' },
  'Station 2': { bg: '#DBEAFE', color: '#1E40AF' },
};

const ROLES = ['Administrator', 'ER', 'Station 1', 'Station 2'];

export default function ManageUsersScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  const load = async () => {
    setRefreshing(true);
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (e) {
      Alert.alert('Error', 'Could not load users');
    }
    setRefreshing(false);
  };

  useEffect(() => { load(); }, []);

  const reset = () => { setForm(EMPTY); setEditId(null); };

  const handleEdit = (u) => {
    setForm({ name: u.name, user_name: u.user_name, pass: '', type: u.type });
    setEditId(u.user_id);
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.user_name || (!editId && !form.pass)) {
      Alert.alert('Validation', 'All fields are required!'); return;
    }
    setSaving(true);
    try {
      if (editId) {
        await api.put(`/users/${editId}`, form);
        Alert.alert('✅ Success', 'User updated.');
      } else {
        await api.post('/users', form);
        Alert.alert('✅ Success', 'User created.');
      }
      setShowForm(false); reset(); load();
    } catch (e) {
      Alert.alert('Error', e.response?.data?.error || 'Save failed');
    }
    setSaving(false);
  };

  const handleDelete = () => {
    if (!editId) return;
    Alert.alert('Delete User', 'Are you sure you want to delete this user?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try {
          await api.delete(`/users/${editId}`);
          Alert.alert('Success', 'User deleted.');
          setShowForm(false); reset(); load();
        } catch (e) { Alert.alert('Error', 'Could not delete user'); }
      }}
    ]);
  };

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.user_name.toLowerCase().includes(search.toLowerCase()) ||
    u.type.toLowerCase().includes(search.toLowerCase())
  );

  if (showForm) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, paddingBottom: 80 }}>
        <View style={styles.formHeader}>
          <Text style={styles.formTitle}>👥 {editId ? 'Edit User' : 'Add New User'}</Text>
          <TouchableOpacity onPress={() => { setShowForm(false); reset(); }}>
            <Ionicons name="close" size={26} color="#94a3b8" />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Full Name *</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="Employee full name"
          value={form.name} onChangeText={v => setForm({ ...form, name: v })} />

        <Text style={styles.label}>Username *</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="Login username"
          value={form.user_name} onChangeText={v => setForm({ ...form, user_name: v })} autoCapitalize="none" />

        <Text style={styles.label}>Password {editId ? '(Leave blank to keep current)' : '*'}</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="Set password"
          secureTextEntry value={form.pass} onChangeText={v => setForm({ ...form, pass: v })} />

        <Text style={styles.label}>User Type *</Text>
        <View style={styles.roleGrid}>
          {ROLES.map(role => (
            <TouchableOpacity key={role} style={[styles.roleBtn, form.type === role && styles.roleBtnActive]}
              onPress={() => setForm({ ...form, type: role })}>
              <Text style={[styles.roleBtnTxt, form.type === role && { color: '#fff' }]}>{role}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.hintBox}>
          <Text style={styles.hintLabel}>Role Access:</Text>
          <Text style={styles.hintText}>🔑 Administrator — Full access</Text>
          <Text style={styles.hintText}>🚑 ER — Rooms, Patient, Admitting</Text>
          <Text style={styles.hintText}>🏥 Station 1 — Rooms, Patient, Newborn, Discharge</Text>
          <Text style={styles.hintText}>📋 Station 2 — Rooms, Patient, Discharge</Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 24 }}>
          {editId && (
            <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
              <Ionicons name="trash-outline" size={20} color="#f87171" />
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.newBtn} onPress={reset}>
            <Text style={styles.newBtnTxt}>New</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.saveBtn, { flex: 1 }]} onPress={handleSave} disabled={saving}>
            {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnTxt}>{editId ? 'Update' : 'Save'}</Text>}
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#94a3b8" />
          <TextInput style={styles.searchInput} placeholderTextColor="#94a3b8"
            placeholder="Search users..." value={search} onChangeText={setSearch} />
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => String(item.user_id)}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor="#0ea5e9" />}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ListEmptyComponent={<Text style={styles.empty}>No users found.</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => handleEdit(item)}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text style={styles.userName}>{item.name}</Text>
                <Text style={styles.userDetail}>@{item.user_name} · ID: {item.user_id}</Text>
              </View>
              <View style={[styles.badge, { backgroundColor: ROLE_COLORS[item.type]?.bg || '#334155' }]}>
                <Text style={{ color: ROLE_COLORS[item.type]?.color || '#fff', fontSize: 11, fontWeight: 'bold' }}>{item.type}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity style={styles.fab} onPress={() => { reset(); setShowForm(true); }}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  searchBar: { padding: 16 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', borderRadius: 10, paddingHorizontal: 12, borderWidth: 1, borderColor: '#334155' },
  searchInput: { flex: 1, color: '#fff', paddingVertical: 12, paddingLeft: 8 },
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#334155' },
  userName: { color: '#f8fafc', fontSize: 16, fontWeight: 'bold' },
  userDetail: { color: '#94a3b8', fontSize: 13, marginTop: 2 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 40, fontSize: 16 },
  fab: { position: 'absolute', bottom: 24, right: 24, backgroundColor: '#0ea5e9', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 6 },
  
  // Form Screen
  formHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  formTitle: { fontSize: 22, fontWeight: 'bold', color: '#f8fafc' },
  label: { color: '#94a3b8', fontSize: 13, marginBottom: 6, marginTop: 14 },
  input: { backgroundColor: '#1e293b', color: '#f1f5f9', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#334155', fontSize: 15 },
  roleGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  roleBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  roleBtnActive: { backgroundColor: '#0ea5e9', borderColor: '#0ea5e9' },
  roleBtnTxt: { color: '#94a3b8', fontWeight: 'bold', fontSize: 13 },
  hintBox: { backgroundColor: '#1e293b', padding: 12, borderRadius: 10, marginTop: 20, borderWidth: 1, borderColor: '#334155' },
  hintLabel: { color: '#e2e8f0', fontWeight: 'bold', fontSize: 13, marginBottom: 6 },
  hintText: { color: '#94a3b8', fontSize: 12, marginBottom: 4 },
  saveBtn: { backgroundColor: '#0ea5e9', borderRadius: 10, padding: 16, alignItems: 'center' },
  saveBtnTxt: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  deleteBtn: { backgroundColor: '#1e293b', borderRadius: 10, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: '#7f1d1d' },
  newBtn: { backgroundColor: '#1e293b', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 16, alignItems: 'center', borderWidth: 1, borderColor: '#334155' },
  newBtnTxt: { color: '#94a3b8', fontWeight: 'bold' },
});
