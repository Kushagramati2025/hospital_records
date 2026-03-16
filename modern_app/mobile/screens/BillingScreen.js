import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  FlatList, Alert, ActivityIndicator, ScrollView, RefreshControl
} from 'react-native';
import api from '../api';
import { Ionicons } from '@expo/vector-icons';

// Exact fields from web Billing page in App.jsx
const EMPTY = { CASENUM: '', NUMDAYS: '1', MEDICINERF: '0', LAB: '0', PROFESSIONALFEE: '0', OTHERFEE: '0', TOTAL: '0' };

// Matches web calcTotal: NUMDAYS * 500 + fees
const calcTotal = (f) => {
  const t = parseFloat(f.NUMDAYS || 0) * 500
    + parseFloat(f.MEDICINERF || 0)
    + parseFloat(f.LAB || 0)
    + parseFloat(f.PROFESSIONALFEE || 0)
    + parseFloat(f.OTHERFEE || 0);
  return t.toFixed(2);
};

export default function BillingScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [patients, setPatients] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [patSearch, setPatSearch] = useState('');

  const setField = (k, v) => {
    setForm(prev => {
      const updated = { ...prev, [k]: v };
      return { ...updated, TOTAL: calcTotal(updated) };
    });
  };

  const load = async () => {
    setRefreshing(true);
    try {
      const [bRes, pRes] = await Promise.all([api.get('/billing'), api.get('/patients')]);
      setData(bRes.data);
      // Billing is for discharged patients (ADMITTED === 0)
      setPatients(pRes.data.filter(p => p.ADMITTED === 0));
    } catch (e) { Alert.alert('Error', 'Could not load billing data'); }
    setRefreshing(false);
  };

  useEffect(() => {
    const unsub = navigation.addListener('focus', load);
    return unsub;
  }, [navigation]);

  const handleSave = async () => {
    if (!form.CASENUM) { Alert.alert('Validation', 'Please select a patient.'); return; }
    setSaving(true);
    try {
      await api.post('/billing', form);
      Alert.alert('✅ Success', 'Billing record saved!', [{ text: 'OK', onPress: () => { setShowForm(false); setForm(EMPTY); load(); } }]);
    } catch (e) { Alert.alert('❌ Error', e.response?.data?.error || 'Save failed'); }
    setSaving(false);
  };

  const totalRevenue = data.reduce((s, d) => s + parseFloat(d.TOTAL || 0), 0);
  const filteredPats = patients.filter(p =>
    (p.FNAME + ' ' + p.LNAME).toLowerCase().includes(patSearch.toLowerCase()) ||
    String(p.CASENUM).includes(patSearch)
  );
  const selectedPat = patients.find(p => p.CASENUM == form.CASENUM);

  if (showForm) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, paddingBottom: 80 }}>
        <View style={styles.formHeader}>
          <Text style={styles.formTitle}>💰 New Billing Entry</Text>
          <TouchableOpacity onPress={() => { setShowForm(false); setForm(EMPTY); }}>
            <Ionicons name="close" size={26} color="#94a3b8" />
          </TouchableOpacity>
        </View>
        <Text style={styles.subTitle}>Create a billing record for a patient</Text>

        {/* Patient selector */}
        <Text style={styles.label}>Patient (Case No.) *</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="Search discharged patient..."
          value={patSearch} onChangeText={setPatSearch} />
        {!selectedPat && patSearch.length > 0 && filteredPats.slice(0, 5).map(p => (
          <TouchableOpacity key={p.CASENUM} style={styles.suggestion}
            onPress={() => { setField('CASENUM', p.CASENUM); setPatSearch(''); }}>
            <Text style={styles.sugTitle}>{p.CASENUM} — {p.FNAME} {p.LNAME}</Text>
          </TouchableOpacity>
        ))}
        {selectedPat && (
          <View style={styles.selectedBox}>
            <Text style={styles.selectedTxt}>✅ Case #{selectedPat.CASENUM} — {selectedPat.FNAME} {selectedPat.LNAME}</Text>
            <TouchableOpacity onPress={() => { setField('CASENUM', ''); setPatSearch(''); }}>
              <Text style={{ color: '#f87171', fontWeight: 'bold' }}>✕</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Fee fields */}
        <Text style={styles.label}>No. of Days</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" keyboardType="numeric"
          value={String(form.NUMDAYS)} onChangeText={v => setField('NUMDAYS', v)} />

        <Text style={styles.label}>Medicine Fee (₱)</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" keyboardType="decimal-pad"
          value={String(form.MEDICINERF)} onChangeText={v => setField('MEDICINERF', v)} />

        <Text style={styles.label}>Laboratory Fee (₱)</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" keyboardType="decimal-pad"
          value={String(form.LAB)} onChangeText={v => setField('LAB', v)} />

        <Text style={styles.label}>Professional Fee (₱)</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" keyboardType="decimal-pad"
          value={String(form.PROFESSIONALFEE)} onChangeText={v => setField('PROFESSIONALFEE', v)} />

        <Text style={styles.label}>Other Fees (₱)</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" keyboardType="decimal-pad"
          value={String(form.OTHERFEE)} onChangeText={v => setField('OTHERFEE', v)} />

        {/* Auto-computed total */}
        <View style={styles.totalBox}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalValue}>₱{parseFloat(form.TOTAL).toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
        </View>
        <Text style={styles.calcNote}>* Room cost auto-calculated at ₱500/day × {form.NUMDAYS} days</Text>

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 20 }}>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => { setShowForm(false); setForm(EMPTY); }}>
            <Text style={{ color: '#94a3b8', fontWeight: 'bold' }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.saveBtn, { flex: 1 }]} onPress={handleSave} disabled={saving}>
            {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnTxt}>💾 Save Billing</Text>}
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      {/* Revenue summary bar */}
      <View style={styles.revenueBar}>
        <Text style={styles.revenueLabel}>Total Revenue</Text>
        <Text style={styles.revenueValue}>₱{totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
      </View>

      <FlatList
        data={data}
        keyExtractor={(item, i) => String(item.BILLINGID || i)}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor="#22c55e" />}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        ListEmptyComponent={<Text style={styles.empty}>No billing records found.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <Text style={styles.patName}>{item.LNAME}, {item.FNAME}</Text>
              <Text style={styles.total}>₱{parseFloat(item.TOTAL || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
            </View>
            <Text style={styles.detail}>📋 Case #{item.CASENUM} · Bill #{item.BILLINGID}</Text>
            <View style={styles.feeRow}>
              <View style={styles.feeItem}>
                <Text style={styles.feeLabel}>Days</Text>
                <Text style={styles.feeValue}>{item.NUMDAYS}</Text>
              </View>
              <View style={styles.feeItem}>
                <Text style={styles.feeLabel}>Medicine</Text>
                <Text style={styles.feeValue}>₱{parseFloat(item.MEDICINERF || 0).toLocaleString()}</Text>
              </View>
              <View style={styles.feeItem}>
                <Text style={styles.feeLabel}>Lab</Text>
                <Text style={styles.feeValue}>₱{parseFloat(item.LAB || 0).toLocaleString()}</Text>
              </View>
              <View style={styles.feeItem}>
                <Text style={styles.feeLabel}>Prof. Fee</Text>
                <Text style={styles.feeValue}>₱{parseFloat(item.PROFESSIONALFEE || 0).toLocaleString()}</Text>
              </View>
            </View>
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
  revenueBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1e293b', padding: 16, borderBottomWidth: 1, borderBottomColor: '#334155' },
  revenueLabel: { color: '#94a3b8', fontWeight: '600', fontSize: 14 },
  revenueValue: { color: '#22c55e', fontWeight: 'bold', fontSize: 20 },
  card: { backgroundColor: '#1e293b', padding: 16, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#334155' },
  patName: { color: '#f8fafc', fontSize: 16, fontWeight: 'bold' },
  total: { color: '#22c55e', fontWeight: 'bold', fontSize: 18 },
  detail: { color: '#94a3b8', fontSize: 12, marginBottom: 8 },
  feeRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  feeItem: { backgroundColor: '#0f172a', padding: 8, borderRadius: 8, minWidth: 70 },
  feeLabel: { color: '#64748b', fontSize: 10, textTransform: 'uppercase', fontWeight: '600' },
  feeValue: { color: '#e2e8f0', fontSize: 13, fontWeight: 'bold', marginTop: 2 },
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 40, fontSize: 16 },
  fab: { position: 'absolute', bottom: 24, right: 24, backgroundColor: '#22c55e', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 6 },
  // Form
  formHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  formTitle: { fontSize: 22, fontWeight: 'bold', color: '#f8fafc' },
  subTitle: { color: '#94a3b8', fontSize: 14, marginBottom: 16 },
  label: { color: '#94a3b8', fontSize: 13, marginBottom: 6, marginTop: 14 },
  input: { backgroundColor: '#1e293b', color: '#f1f5f9', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#334155', fontSize: 15 },
  suggestion: { backgroundColor: '#1e293b', padding: 12, borderRadius: 8, marginBottom: 4, borderWidth: 1, borderColor: '#22c55e50' },
  sugTitle: { color: '#e2e8f0', fontSize: 14, fontWeight: '600' },
  selectedBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#22c55e20', padding: 12, borderRadius: 10, marginBottom: 8 },
  selectedTxt: { color: '#4ade80', fontWeight: '600', flex: 1, fontSize: 13 },
  totalBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#22c55e15', padding: 16, borderRadius: 12, marginTop: 16, borderWidth: 1, borderColor: '#22c55e40' },
  totalLabel: { color: '#94a3b8', fontWeight: 'bold', fontSize: 15 },
  totalValue: { color: '#22c55e', fontWeight: 'bold', fontSize: 22 },
  calcNote: { color: '#475569', fontSize: 12, marginTop: 6, textAlign: 'right' },
  cancelBtn: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155', borderRadius: 10, paddingHorizontal: 18, paddingVertical: 14, alignItems: 'center' },
  saveBtn: { backgroundColor: '#22c55e', borderRadius: 10, padding: 16, alignItems: 'center' },
  saveBtnTxt: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
