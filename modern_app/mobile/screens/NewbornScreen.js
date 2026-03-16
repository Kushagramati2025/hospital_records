import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  FlatList, Alert, ActivityIndicator, ScrollView, RefreshControl
} from 'react-native';
import api from '../api';
import { Ionicons } from '@expo/vector-icons';

// Exact fields from web Newborns page in App.jsx
const EMPTY = { CASENUM: '', CNAME: '', CSEX: 'Male', DBIRTH: '', TIMEBIRTH: '', TYPOFBIRTH: 'Normal', WEIGHTBIRTH: '', DOCID: '' };

export default function NewbornScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const load = async () => {
    setRefreshing(true);
    try {
      const [nRes, dRes] = await Promise.all([api.get('/newborn'), api.get('/doctors')]);
      setData(nRes.data); setDoctors(dRes.data);
    } catch (e) { Alert.alert('Error', 'Could not load newborn records'); }
    setRefreshing(false);
  };

  useEffect(() => {
    const unsub = navigation.addListener('focus', load);
    return unsub;
  }, [navigation]);

  const handleSave = async () => {
    if (!form.CNAME) { Alert.alert('Validation', 'Child Name is required.'); return; }
    setSaving(true);
    try {
      await api.post('/newborn', form);
      Alert.alert('✅ Success', 'Newborn record saved!', [{ text: 'OK', onPress: () => { setShowForm(false); setForm(EMPTY); load(); } }]);
    } catch (e) { Alert.alert('❌ Error', e.response?.data?.error || 'Save failed'); }
    setSaving(false);
  };

  if (showForm) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, paddingBottom: 80 }}>
        <View style={styles.formHeader}>
          <Text style={styles.formTitle}>👶 Newborn Record</Text>
          <TouchableOpacity onPress={() => { setShowForm(false); setForm(EMPTY); }}>
            <Ionicons name="close" size={26} color="#94a3b8" />
          </TouchableOpacity>
        </View>
        <Text style={styles.subTitle}>Register a new delivery record</Text>

        <Text style={styles.label}>Mother's Case No.</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="Mother's case no." keyboardType="numeric"
          value={String(form.CASENUM)} onChangeText={v => set('CASENUM', v)} />

        <Text style={styles.label}>Child Name *</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="Full name of child"
          value={form.CNAME} onChangeText={v => set('CNAME', v)} />

        <Text style={styles.label}>Sex</Text>
        <View style={styles.toggleRow}>
          {['Male', 'Female'].map(s => (
            <TouchableOpacity key={s} style={[styles.toggle, form.CSEX === s && styles.toggleActive]} onPress={() => set('CSEX', s)}>
              <Text style={[styles.toggleTxt, form.CSEX === s && { color: '#fff' }]}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Date of Birth * (YYYY-MM-DD)</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="e.g. 2026-03-13"
          value={form.DBIRTH} onChangeText={v => set('DBIRTH', v)} />

        <Text style={styles.label}>Time of Birth (HH:MM)</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="e.g. 14:30"
          value={form.TIMEBIRTH} onChangeText={v => set('TIMEBIRTH', v)} />

        <Text style={styles.label}>Type of Birth</Text>
        <View style={styles.toggleRow}>
          {['Normal', 'Caesarean', 'Forceps'].map(t => (
            <TouchableOpacity key={t} style={[styles.toggle, form.TYPOFBIRTH === t && styles.toggleActive]} onPress={() => set('TYPOFBIRTH', t)}>
              <Text style={[styles.toggleTxt, form.TYPOFBIRTH === t && { color: '#fff' }]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Birth Weight (kg)</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="e.g. 3.2" keyboardType="decimal-pad"
          value={String(form.WEIGHTBIRTH)} onChangeText={v => set('WEIGHTBIRTH', v)} />

        <Text style={styles.label}>Attending Physician</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
          <TouchableOpacity style={[styles.chip, !form.DOCID && styles.chipActive]} onPress={() => set('DOCID', '')}>
            <Text style={[styles.chipTxt, !form.DOCID && { color: '#fff' }]}>-- None --</Text>
          </TouchableOpacity>
          {doctors.map(d => (
            <TouchableOpacity key={d.DOCID} style={[styles.chip, String(form.DOCID) === String(d.DOCID) && styles.chipActive]}
              onPress={() => set('DOCID', d.DOCID)}>
              <Text style={[styles.chipTxt, String(form.DOCID) === String(d.DOCID) && { color: '#fff' }]}>{d.DOCNAME}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 20 }}>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => { setShowForm(false); setForm(EMPTY); }}>
            <Text style={{ color: '#94a3b8', fontWeight: 'bold' }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.saveBtn, { flex: 1 }]} onPress={handleSave} disabled={saving}>
            {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnTxt}>💾 Save</Text>}
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={item => String(item.NEWBORNID)}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor="#f59e0b" />}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ListEmptyComponent={<Text style={styles.empty}>No newborn records found.</Text>}
        ListFooterComponent={data.length > 0 ? <Text style={styles.footer}>Total: {data.length} records</Text> : null}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <Text style={styles.childName}>{item.CNAME}</Text>
              <View style={styles.sexBadge}>
                <Text style={{ color: item.CSEX === 'Male' ? '#38bdf8' : '#f472b6', fontSize: 12, fontWeight: 'bold' }}>{item.CSEX}</Text>
              </View>
            </View>
            <Text style={styles.detail}>📅 DOB: {new Date(item.DBIRTH).toLocaleDateString()}</Text>
            {item.TIMEBIRTH && <Text style={styles.detail}>⏰ Time: {item.TIMEBIRTH}</Text>}
            <Text style={styles.detail}>🏥 Type: {item.TYPOFBIRTH} · ⚖️ Weight: {item.WEIGHTBIRTH} kg</Text>
            {item.DOCNAME && <Text style={styles.detail}>👨‍⚕️ Dr. {item.DOCNAME}</Text>}
          </View>
        )}
      />
      <TouchableOpacity style={styles.fab} onPress={() => { setForm(EMPTY); setShowForm(true); }}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  formHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  formTitle: { fontSize: 22, fontWeight: 'bold', color: '#f8fafc' },
  subTitle: { color: '#94a3b8', fontSize: 14, marginBottom: 16 },
  label: { color: '#94a3b8', fontSize: 13, marginBottom: 6, marginTop: 14 },
  input: { backgroundColor: '#1e293b', color: '#f1f5f9', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#334155', fontSize: 15 },
  toggleRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 4 },
  toggle: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  toggleActive: { backgroundColor: '#f59e0b', borderColor: '#f59e0b' },
  toggleTxt: { color: '#64748b', fontWeight: '600', fontSize: 14 },
  chip: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155', borderRadius: 10, padding: 10, marginRight: 8, minWidth: 110, alignItems: 'center' },
  chipActive: { borderColor: '#f59e0b', backgroundColor: '#f59e0b' },
  chipTxt: { color: '#e2e8f0', fontWeight: '600', fontSize: 13 },
  cancelBtn: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155', borderRadius: 10, paddingHorizontal: 18, paddingVertical: 14, alignItems: 'center' },
  saveBtn: { backgroundColor: '#f59e0b', borderRadius: 10, padding: 16, alignItems: 'center' },
  saveBtnTxt: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#334155' },
  childName: { color: '#f8fafc', fontSize: 18, fontWeight: 'bold' },
  sexBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  detail: { color: '#94a3b8', fontSize: 13, marginTop: 3 },
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 40, fontSize: 16 },
  footer: { color: '#475569', textAlign: 'center', fontSize: 12, marginTop: 12 },
  fab: { position: 'absolute', bottom: 24, right: 24, backgroundColor: '#f59e0b', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 6 },
});
