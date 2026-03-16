import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert, ActivityIndicator, RefreshControl } from 'react-native';
import api from '../api';
import { Ionicons } from '@expo/vector-icons';

export default function DiagnosisScreen() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ DIAGNOSIS: '', DESCRIPTION: '' });
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);

  const load = async () => {
    setRefreshing(true);
    try { const { data } = await api.get('/diagnosis'); setList(data); }
    catch (e) { Alert.alert('Error', 'Could not load diagnosis list'); }
    setRefreshing(false);
  };

  useEffect(() => { load(); }, []);

  const resetForm = () => { setForm({ DIAGNOSIS: '', DESCRIPTION: '' }); setEditId(null); };

  const handleRow = (row) => {
    setForm({ DIAGNOSIS: row.DIAGNOSIS, DESCRIPTION: row.DESCRIPTION || '' });
    setEditId(row.DIAGNOSISID);
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.DIAGNOSIS) { Alert.alert('Validation', 'Diagnosis name is required.'); return; }
    setSaving(true);
    try {
      if (editId) await api.put(`/diagnosis/${editId}`, form);
      else await api.post('/diagnosis', form);
      resetForm(); setShowForm(false); load();
    } catch (e) { Alert.alert('Error', 'Could not save'); }
    setSaving(false);
  };

  const filtered = list.filter(d => d.DIAGNOSIS.toLowerCase().includes(search.toLowerCase()));

  if (showForm) {
    return (
      <View style={styles.container}>
        <View style={styles.formHeader}>
          <Text style={styles.formTitle}>🔬 {editId ? `Edit ID #${editId}` : 'Add New Diagnosis'}</Text>
          <TouchableOpacity onPress={() => { setShowForm(false); resetForm(); }}>
            <Ionicons name="close" size={26} color="#94a3b8" />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Diagnosis Name *</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="e.g. Pneumonia"
          value={form.DIAGNOSIS} onChangeText={v => setForm(f => ({ ...f, DIAGNOSIS: v }))} />

        <Text style={styles.label}>Description</Text>
        <TextInput style={[styles.input, { height: 100 }]} placeholderTextColor="#475569"
          placeholder="Optional description..." multiline value={form.DESCRIPTION}
          onChangeText={v => setForm(f => ({ ...f, DESCRIPTION: v }))} />

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 20 }}>
          <TouchableOpacity style={styles.newBtn} onPress={() => { resetForm(); }}>
            <Text style={styles.newBtnTxt}>+ New</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.listBtn} onPress={() => { setShowForm(false); resetForm(); load(); }}>
            <Text style={styles.listBtnTxt}>↻ List</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.saveBtn, { flex: 1 }]} onPress={handleSave} disabled={saving}>
            {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnTxt}>{editId ? '💾 Update' : '💾 Save'}</Text>}
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="#94a3b8" />
          <TextInput style={styles.searchInput} placeholderTextColor="#94a3b8"
            placeholder="Search diagnosis..." value={search} onChangeText={setSearch} />
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => String(item.DIAGNOSISID)}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.card, editId === item.DIAGNOSISID && styles.cardSelected]}
            onPress={() => handleRow(item)}>
            <View style={{ flex: 1 }}>
              <Text style={styles.diagName}>{item.DIAGNOSIS}</Text>
              {item.DESCRIPTION ? <Text style={styles.diagDesc} numberOfLines={2}>{item.DESCRIPTION}</Text> : null}
            </View>
            <Text style={styles.editHint}>Tap to edit</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No diagnosis records found.</Text>}
        ListFooterComponent={<Text style={styles.footer}>Total: {list.length} · Tap a row to edit</Text>}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor="#06b6d4" />}
      />

      <TouchableOpacity style={styles.fab} onPress={() => { resetForm(); setShowForm(true); }}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', padding: 16 },
  formHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  formTitle: { fontSize: 20, fontWeight: 'bold', color: '#f8fafc' },
  label: { color: '#94a3b8', fontSize: 13, marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: '#1e293b', color: '#f1f5f9', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#334155', fontSize: 15 },
  newBtn: { backgroundColor: '#1e293b', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1, borderColor: '#334155' },
  newBtnTxt: { color: '#94a3b8', fontWeight: 'bold', fontSize: 14 },
  listBtn: { backgroundColor: '#1e293b', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, borderWidth: 1, borderColor: '#334155' },
  listBtnTxt: { color: '#94a3b8', fontWeight: 'bold', fontSize: 14 },
  saveBtn: { backgroundColor: '#06b6d4', borderRadius: 10, padding: 14, alignItems: 'center' },
  saveBtnTxt: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  searchRow: { marginBottom: 12 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', borderRadius: 10, paddingHorizontal: 12, borderWidth: 1, borderColor: '#334155' },
  searchInput: { flex: 1, color: '#fff', paddingVertical: 12, paddingLeft: 8 },
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#334155', flexDirection: 'row', alignItems: 'center' },
  cardSelected: { borderColor: '#06b6d4', backgroundColor: '#06b6d415' },
  diagName: { color: '#f8fafc', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  diagDesc: { color: '#94a3b8', fontSize: 13 },
  editHint: { color: '#334155', fontSize: 11 },
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 40, fontSize: 16 },
  footer: { color: '#475569', textAlign: 'center', fontSize: 12, marginTop: 16 },
  fab: { position: 'absolute', bottom: 24, right: 24, backgroundColor: '#06b6d4', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 6 },
});
