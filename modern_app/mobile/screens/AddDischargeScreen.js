import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Alert, ActivityIndicator
} from 'react-native';
import api from '../api';

const EMPTY = {
  ADMITTINGID: '', CASENUM: '',
  PHYSICIAN: '', FINALDIAGNOSIS: '', OTHERDIAGNOSIS: '',
  CHIEFCOMPLAINT: '', DISCHARGEDDATE: new Date().toISOString().slice(0, 10),
  ADMITTINGCLERK: '', REFERREDBY: '', ICD_RUVCODE: '',
  ALERGICTO: '', DATAFURNISHBY: '', ADDOFINFORMANT: '', RELATIONTOPATIEN: '',
  DISPOSISTION: 'Discharge', RESULT: 'Recovered',
};

function ToggleRow({ options, value, onChange }) {
  return (
    <View style={styles.toggleRow}>
      {options.map(o => (
        <TouchableOpacity key={o} onPress={() => onChange(o)}
          style={[styles.toggle, value === o && styles.toggleActive]}>
          <Text style={[styles.toggleTxt, value === o && { color: '#fff' }]}>{o}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default function AddDischargeScreen({ navigation }) {
  const [admissions, setAdmissions] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [diagnoses, setDiagnoses] = useState([]);

  const [caseSearch, setCaseSearch] = useState('');
  const [patient, setPatient] = useState(null);
  const [searching, setSearching] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  useEffect(() => {
    const load = async () => {
      try {
        const [aRes, dRes, dgRes] = await Promise.all([
          api.get('/admitting'), api.get('/doctors'), api.get('/diagnosis'),
        ]);
        setAdmissions(aRes.data.filter(a => a.ADMITTINGSTATUS === 1));
        setDoctors(dRes.data);
        setDiagnoses(dgRes.data);
      } catch (e) { Alert.alert('Error', 'Could not load data'); }
    };
    load();
  }, []);

  const handleSearch = () => {
    if (!caseSearch) return;
    setSearching(true);
    const found = admissions.find(a => String(a.CASENUM) === String(caseSearch));
    if (found) {
      setPatient(found);
      const admitDate = new Date(found.DATEADMIT);
      const disDate = new Date(form.DISCHARGEDDATE);
      const numDays = Math.max(1, Math.ceil((disDate - admitDate) / (1000 * 60 * 60 * 24)));
      setForm(f => ({ ...f, CASENUM: found.CASENUM, ADMITTINGID: found.ADMITTINGID, NUM_DAYS: numDays }));
    } else {
      Alert.alert('Not Found', `No admitted patient with Case No. ${caseSearch}`);
    }
    setSearching(false);
  };

  // Also show list if they prefer tap
  const filteredAdmissions = admissions.filter(a =>
    (a.FNAME + ' ' + a.LNAME).toLowerCase().includes(caseSearch.toLowerCase()) ||
    String(a.CASENUM).includes(caseSearch)
  );

  const numDays = patient
    ? Math.max(1, Math.ceil((new Date(form.DISCHARGEDDATE) - new Date(patient.DATEADMIT)) / (1000 * 60 * 60 * 24)))
    : 0;

  const resetAll = () => {
    setPatient(null); setCaseSearch('');
    setForm(EMPTY);
  };

  const handleSave = async () => {
    const required = ['PHYSICIAN', 'FINALDIAGNOSIS', 'OTHERDIAGNOSIS', 'CHIEFCOMPLAINT', 'ADMITTINGCLERK', 'REFERREDBY', 'ICD_RUVCODE'];
    const missing = required.filter(k => !form[k]);
    if (missing.length > 0) {
      Alert.alert('Validation', `Please fill in: ${missing.join(', ')}`); return;
    }
    setSaving(true);
    try {
      await api.post('/discharge', form);
      Alert.alert('✅ Success', 'Patient discharged! Bed has been freed.', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (e) {
      Alert.alert('❌ Error', e.response?.data?.error || 'Discharge failed');
    }
    setSaving(false);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, paddingBottom: 80 }}>

      {/* Search Section */}
      <Text style={styles.sectionHead}>🔍 Find Admitted Patient</Text>
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 8 }}>
        <TextInput style={[styles.input, { flex: 1 }]} placeholderTextColor="#475569"
          placeholder="Case No. or name..." value={caseSearch} onChangeText={setCaseSearch}
          onSubmitEditing={handleSearch} returnKeyType="search" />
        <TouchableOpacity style={styles.searchBtn} onPress={handleSearch} disabled={searching}>
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>{searching ? '...' : '🔍'}</Text>
        </TouchableOpacity>
      </View>

      {/* Suggestion list from typing */}
      {!patient && caseSearch.length > 0 && filteredAdmissions.slice(0, 5).map(a => (
        <TouchableOpacity key={a.ADMITTINGID} style={styles.suggestion}
          onPress={() => { setPatient(a); setForm(f => ({ ...f, CASENUM: a.CASENUM, ADMITTINGID: a.ADMITTINGID })); setCaseSearch(''); }}>
          <Text style={styles.suggestionTitle}>{a.FNAME} {a.LNAME}</Text>
          <Text style={styles.suggestionSub}>Case #{a.CASENUM} · {a.RNAME}, Bed {a.BEDNUM}</Text>
        </TouchableOpacity>
      ))}

      {/* Patient Summary Banner */}
      {patient && (
        <View style={styles.patientBanner}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={styles.bannerName}>{patient.FNAME} {patient.LNAME}</Text>
            <TouchableOpacity onPress={resetAll}><Text style={{ color: '#f87171', fontWeight: 'bold' }}>✕ Clear</Text></TouchableOpacity>
          </View>
          {[
            { l: 'Case No.', v: patient.CASENUM },
            { l: 'Room', v: patient.RNAME },
            { l: 'Bed', v: `Bed ${patient.BEDNUM}` },
            { l: 'Physician', v: patient.DOCNAME },
            { l: 'Date Admitted', v: new Date(patient.DATEADMIT).toLocaleDateString() },
            { l: 'Days So Far', v: numDays },
          ].map(s => (
            <View key={s.l} style={styles.bannerRow}>
              <Text style={styles.bannerLabel}>{s.l}</Text>
              <Text style={styles.bannerValue}>{s.v}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Discharge Form — only shown after patient selected */}
      {patient && (
        <>
          <Text style={styles.sectionHead}>📋 Discharge Information</Text>

          <Text style={styles.label}>Attending Physician *</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
            {doctors.map(d => (
              <TouchableOpacity key={d.DOCID} onPress={() => set('PHYSICIAN', d.DOCNAME)}
                style={[styles.chip, form.PHYSICIAN === d.DOCNAME && styles.chipActive]}>
                <Text style={[styles.chipTxt, form.PHYSICIAN === d.DOCNAME && { color: '#fff' }]}>{d.DOCNAME}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.label}>Discharge Date *</Text>
          <TextInput style={styles.input} placeholderTextColor="#475569" value={form.DISCHARGEDDATE}
            onChangeText={v => set('DISCHARGEDDATE', v)} placeholder="YYYY-MM-DD" />

          <Text style={styles.label}>Final Diagnosis *</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
            {diagnoses.map(d => (
              <TouchableOpacity key={d.DIAGNOSISID} onPress={() => set('FINALDIAGNOSIS', d.DIAGNOSIS)}
                style={[styles.chip, form.FINALDIAGNOSIS === d.DIAGNOSIS && styles.chipActive]}>
                <Text style={[styles.chipTxt, form.FINALDIAGNOSIS === d.DIAGNOSIS && { color: '#fff' }]}>{d.DIAGNOSIS}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.label}>ICD/RUV Code *</Text>
          <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="e.g. A90"
            value={form.ICD_RUVCODE} onChangeText={v => set('ICD_RUVCODE', v)} />

          <Text style={styles.label}>Chief Complaint *</Text>
          <TextInput style={[styles.input, { height: 70 }]} placeholderTextColor="#475569" multiline
            placeholder="Patient's chief complaint at admission" value={form.CHIEFCOMPLAINT} onChangeText={v => set('CHIEFCOMPLAINT', v)} />

          <Text style={styles.label}>Other Diagnosis *</Text>
          <TextInput style={styles.input} placeholderTextColor="#475569"
            placeholder="Other diagnoses noted" value={form.OTHERDIAGNOSIS} onChangeText={v => set('OTHERDIAGNOSIS', v)} />

          <Text style={styles.label}>Admitting Clerk *</Text>
          <TextInput style={styles.input} placeholderTextColor="#475569"
            value={form.ADMITTINGCLERK} onChangeText={v => set('ADMITTINGCLERK', v)} />

          <Text style={styles.label}>Referred By *</Text>
          <TextInput style={styles.input} placeholderTextColor="#475569"
            value={form.REFERREDBY} onChangeText={v => set('REFERREDBY', v)} />

          <Text style={styles.label}>Allergic To</Text>
          <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="None"
            value={form.ALERGICTO} onChangeText={v => set('ALERGICTO', v)} />

          <Text style={styles.label}>Data Furnished By</Text>
          <TextInput style={styles.input} placeholderTextColor="#475569"
            value={form.DATAFURNISHBY} onChangeText={v => set('DATAFURNISHBY', v)} />

          <Text style={styles.label}>Address of Informant</Text>
          <TextInput style={styles.input} placeholderTextColor="#475569"
            value={form.ADDOFINFORMANT} onChangeText={v => set('ADDOFINFORMANT', v)} />

          <Text style={styles.label}>Relation to Patient</Text>
          <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="e.g. Spouse"
            value={form.RELATIONTOPATIEN} onChangeText={v => set('RELATIONTOPATIEN', v)} />

          <Text style={styles.label}>Disposition</Text>
          <ToggleRow options={['Discharge', 'HAMA', 'Transferred', 'Absconded']} value={form.DISPOSISTION} onChange={v => set('DISPOSISTION', v)} />

          <Text style={styles.label}>Result</Text>
          <ToggleRow options={['Recovered', 'Improve', 'UnImprove', 'Died', '-48h', '+48H', 'Autopsy', 'No']} value={form.RESULT} onChange={v => set('RESULT', v)} />

          <View style={{ flexDirection: 'row', gap: 10, marginTop: 24 }}>
            <TouchableOpacity style={styles.cancelBtn} onPress={resetAll}>
              <Text style={{ color: '#94a3b8', fontWeight: 'bold' }}>✕ Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.saveBtn, { flex: 1 }]} onPress={handleSave} disabled={saving}>
              {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnTxt}>✅ Discharge Patient</Text>}
            </TouchableOpacity>
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  sectionHead: { fontSize: 16, fontWeight: 'bold', color: '#4ade80', marginTop: 16, marginBottom: 12 },
  label: { color: '#94a3b8', fontSize: 13, marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: '#1e293b', color: '#f1f5f9', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#334155', fontSize: 15, marginBottom: 4 },
  searchBtn: { backgroundColor: '#0ea5e9', borderRadius: 10, paddingHorizontal: 18, justifyContent: 'center', alignItems: 'center' },
  suggestion: { backgroundColor: '#1e293b', padding: 12, borderRadius: 8, marginBottom: 4, borderWidth: 1, borderColor: '#22c55e50' },
  suggestionTitle: { color: '#e2e8f0', fontSize: 15, fontWeight: '600' },
  suggestionSub: { color: '#94a3b8', fontSize: 12, marginTop: 2 },
  patientBanner: { backgroundColor: '#22c55e15', padding: 14, borderRadius: 12, marginVertical: 12, borderWidth: 1, borderColor: '#22c55e40' },
  bannerName: { color: '#4ade80', fontSize: 17, fontWeight: 'bold', marginBottom: 8 },
  bannerRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  bannerLabel: { color: '#64748b', fontSize: 12, textTransform: 'uppercase', fontWeight: '600' },
  bannerValue: { color: '#e2e8f0', fontSize: 13, fontWeight: '600' },
  chip: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155', borderRadius: 10, padding: 10, marginRight: 8, minWidth: 110, alignItems: 'center' },
  chipActive: { borderColor: '#22c55e', backgroundColor: '#22c55e' },
  chipTxt: { color: '#e2e8f0', fontWeight: '600', fontSize: 13, textAlign: 'center' },
  toggleRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  toggle: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  toggleActive: { backgroundColor: '#22c55e', borderColor: '#22c55e' },
  toggleTxt: { color: '#64748b', fontSize: 13, fontWeight: '600' },
  cancelBtn: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155', borderRadius: 10, paddingHorizontal: 18, paddingVertical: 14, alignItems: 'center' },
  saveBtn: { backgroundColor: '#22c55e', borderRadius: 10, padding: 16, alignItems: 'center' },
  saveBtnTxt: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
