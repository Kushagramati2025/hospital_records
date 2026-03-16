import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Alert, ActivityIndicator, RefreshControl } from 'react-native';
import api from '../api';
import { Ionicons } from '@expo/vector-icons';

export default function PhysiciansScreen() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ DOCNAME: '', DOCFIELDS: '', CONTACTNUM: '' });
  const [saving, setSaving] = useState(false);

  const specializations = ['Internal Medicine', 'General Surgery', 'Pediatrics', 'OB-GYNE',
    'Orthopedics', 'Neurology', 'Cardiology', 'ENT', 'Ophthalmology', 'Dermatology',
    'Psychiatry', 'Radiology', 'Anesthesiology', 'Family Medicine', 'General Practitioner'];

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/doctors');
      setDoctors(data);
    } catch (e) { Alert.alert('Error', 'Could not load physicians'); }
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (!form.DOCNAME || !form.DOCFIELDS) { Alert.alert('Validation', 'Name and specialization required.'); return; }
    setSaving(true);
    try {
      if (editId) await api.put(`/doctors/${editId}`, form);
      else await api.post('/doctors', form);
      setShowForm(false); setEditId(null); setForm({ DOCNAME: '', DOCFIELDS: '', CONTACTNUM: '' }); load();
    } catch (e) { Alert.alert('Error', 'Save failed'); }
    setSaving(false);
  };

  const handleDelete = () => {
    if (!editId) return;
    Alert.alert('Delete', 'Delete this physician?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => { await api.delete(`/doctors/${editId}`); setShowForm(false); setEditId(null); load(); } }
    ]);
  };

  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => { setForm({ DOCNAME: item.DOCNAME, DOCFIELDS: item.DOCFIELDS, CONTACTNUM: item.CONTACTNUM || '' }); setEditId(item.DOCID); setShowForm(true); }}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.DOCNAME}</Text>
        <Text style={styles.detail}>{item.DOCFIELDS}</Text>
        {item.CONTACTNUM ? <Text style={styles.detail}>📞 {item.CONTACTNUM}</Text> : null}
      </View>
      <Ionicons name="chevron-forward" size={20} color="#334155" />
    </TouchableOpacity>
  );

  if (showForm) {
    return (
      <View style={styles.container}>
        <View style={styles.formHeader}>
          <Text style={styles.formTitle}>{editId ? 'Edit Physician' : 'Add Physician'}</Text>
          <TouchableOpacity onPress={() => { setShowForm(false); setEditId(null); setForm({ DOCNAME: '', DOCFIELDS: '', CONTACTNUM: '' }); }}>
            <Ionicons name="close" size={26} color="#94a3b8" />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Full Name *</Text>
        <TextInput style={styles.input} placeholderTextColor="#64748b" placeholder="Dr. Full Name" value={form.DOCNAME} onChangeText={v => set('DOCNAME', v)} />

        <Text style={styles.label}>Specialization *</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
          {specializations.map(s => (
            <TouchableOpacity key={s} onPress={() => set('DOCFIELDS', s)} style={[styles.pill, form.DOCFIELDS === s && styles.pillActive]}>
              <Text style={[styles.pillText, form.DOCFIELDS === s && { color: '#fff' }]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Contact Number</Text>
        <TextInput style={styles.input} placeholderTextColor="#64748b" placeholder="09XX-XXX-XXXX" keyboardType="phone-pad" value={form.CONTACTNUM} onChangeText={v => set('CONTACTNUM', v)} />

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={saving}>
          {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnText}>{editId ? '💾 Update' : '💾 Save'}</Text>}
        </TouchableOpacity>
        {editId && <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}><Text style={styles.deleteBtnText}>🗑 Delete Physician</Text></TouchableOpacity>}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={doctors}
        keyExtractor={item => String(item.DOCID)}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor="#38bdf8" />}
        ListEmptyComponent={<Text style={styles.empty}>No physicians found.</Text>}
      />
      <TouchableOpacity style={styles.fab} onPress={() => { setForm({ DOCNAME: '', DOCFIELDS: '', CONTACTNUM: '' }); setEditId(null); setShowForm(true); }}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a', padding: 16 },
  formHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, marginTop: 8 },
  formTitle: { fontSize: 22, fontWeight: 'bold', color: '#f8fafc' },
  label: { color: '#94a3b8', fontSize: 13, marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: '#1e293b', color: '#fff', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#334155', fontSize: 15, marginBottom: 8 },
  pill: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  pillActive: { backgroundColor: '#f43f5e', borderColor: '#f43f5e' },
  pillText: { color: '#94a3b8', fontSize: 12, fontWeight: '600' },
  saveBtn: { backgroundColor: '#f43f5e', borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 20 },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  deleteBtn: { borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 10, borderWidth: 1, borderColor: '#f87171' },
  deleteBtnText: { color: '#f87171', fontWeight: 'bold', fontSize: 14 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#334155' },
  name: { color: '#f8fafc', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  detail: { color: '#94a3b8', fontSize: 13, marginBottom: 2 },
  fab: { position: 'absolute', bottom: 24, right: 24, backgroundColor: '#f43f5e', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 6 },
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 40, fontSize: 16 },
});
