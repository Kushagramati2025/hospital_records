import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import api from '../api';

export default function AddNewbornScreen({ navigation }) {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ NBFNAME: '', NBLNAME: '', MOTHERFIRST: '', MOTHERLAST: '',
    DBIRTH: '', WEIGHT: '', GENDER: 'Male', DOCID: '' });
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  useEffect(() => { api.get('/doctors').then(({ data }) => setDoctors(data)).catch(() => {}); }, []);

  const handleSave = async () => {
    if (!form.NBFNAME || !form.NBLNAME || !form.MOTHERFIRST || !form.MOTHERLAST) {
      Alert.alert('Validation', 'Newborn and mother names are required.'); return;
    }
    setSaving(true);
    try {
      await api.post('/newborn', form);
      Alert.alert('Success', 'Newborn registered!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } catch (e) { Alert.alert('Error', 'Save failed'); }
    setSaving(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, paddingBottom: 60 }}>
      <Text style={styles.section}>Newborn Information</Text>
      <Text style={styles.label}>First Name *</Text>
      <TextInput style={styles.input} placeholderTextColor="#64748b" placeholder="Newborn first name" value={form.NBFNAME} onChangeText={v => set('NBFNAME', v)} />
      <Text style={styles.label}>Last Name *</Text>
      <TextInput style={styles.input} placeholderTextColor="#64748b" placeholder="Newborn last name" value={form.NBLNAME} onChangeText={v => set('NBLNAME', v)} />
      <Text style={styles.label}>Date of Birth (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} placeholderTextColor="#64748b" placeholder="e.g. 2026-03-13" value={form.DBIRTH} onChangeText={v => set('DBIRTH', v)} />
      <Text style={styles.label}>Weight (kg)</Text>
      <TextInput style={styles.input} placeholderTextColor="#64748b" placeholder="e.g. 3.2" keyboardType="decimal-pad" value={form.WEIGHT} onChangeText={v => set('WEIGHT', v)} />
      <Text style={styles.label}>Gender</Text>
      <View style={styles.toggleRow}>
        {['Male', 'Female'].map(g => (
          <TouchableOpacity key={g} style={[styles.toggle, form.GENDER === g && styles.toggleActive]} onPress={() => set('GENDER', g)}>
            <Text style={[styles.toggleText, form.GENDER === g && { color: '#fff' }]}>{g}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.section}>Mother Information</Text>
      <Text style={styles.label}>Mother First Name *</Text>
      <TextInput style={styles.input} placeholderTextColor="#64748b" placeholder="Mother first name" value={form.MOTHERFIRST} onChangeText={v => set('MOTHERFIRST', v)} />
      <Text style={styles.label}>Mother Last Name *</Text>
      <TextInput style={styles.input} placeholderTextColor="#64748b" placeholder="Mother last name" value={form.MOTHERLAST} onChangeText={v => set('MOTHERLAST', v)} />
      <Text style={styles.section}>Attending Physician</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
        {doctors.map(d => (
          <TouchableOpacity key={d.DOCID} onPress={() => set('DOCID', d.DOCID)}
            style={[styles.chip, String(form.DOCID) === String(d.DOCID) && styles.chipActive]}>
            <Text style={[styles.chipText, String(form.DOCID) === String(d.DOCID) && { color: '#fff' }]}>{d.DOCNAME}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={saving}>
        {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnText}>👶 Register Newborn</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  section: { fontSize: 16, fontWeight: 'bold', color: '#f59e0b', marginTop: 20, marginBottom: 10 },
  label: { color: '#94a3b8', fontSize: 13, marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: '#1e293b', color: '#fff', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#334155', fontSize: 15, marginBottom: 8 },
  toggleRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  toggle: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 20, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  toggleActive: { backgroundColor: '#f59e0b', borderColor: '#f59e0b' },
  toggleText: { color: '#94a3b8', fontSize: 14, fontWeight: '600' },
  chip: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155', borderRadius: 10, padding: 10, marginRight: 8, minWidth: 120, alignItems: 'center' },
  chipActive: { borderColor: '#f59e0b', backgroundColor: '#f59e0b' },
  chipText: { color: '#e2e8f0', fontWeight: '600', fontSize: 13 },
  saveBtn: { backgroundColor: '#f59e0b', borderRadius: 12, padding: 18, alignItems: 'center', marginTop: 28, marginBottom: 20 },
  saveBtnText: { color: '#000', fontWeight: 'bold', fontSize: 17 },
});
