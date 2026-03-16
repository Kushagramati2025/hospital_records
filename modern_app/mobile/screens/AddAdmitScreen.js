import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Alert, ActivityIndicator
} from 'react-native';
import api from '../api';

const STEPS = ['Patient', 'Room & Bed', 'Physician & Diagnosis', 'Confirm'];

const EMPTY = {
  CASENUM: '', ROOMID: '', BEDID: '', DOCID: '',
  ADMITTINGDIAGNOSIS: '', DATEADMIT: new Date().toISOString().slice(0, 10),
  ADMITTINGCLERK: '', REFERREDBY: '', PHILHEALTH: 0,
};

export default function AddAdmitScreen({ navigation }) {
  const [patients, setPatients] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [beds, setBeds] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [diagnoses, setDiagnoses] = useState([]);

  const [form, setForm] = useState(EMPTY);
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [patSearch, setPatSearch] = useState('');

  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const selectedPatient = patients.find(p => p.CASENUM == form.CASENUM);
  const selectedRoom = rooms.find(r => r.ROOMID == form.ROOMID);
  const selectedBed = beds.find(b => b.BEDID == form.BEDID);
  const selectedDoc = doctors.find(d => d.DOCID == form.DOCID);
  const availBeds = beds.filter(b => b.ROOMID == form.ROOMID && b.STATUS === 'Available');

  useEffect(() => {
    const load = async () => {
      try {
        const [pRes, rRes, bRes, dRes, dgRes] = await Promise.all([
          api.get('/patients'), api.get('/rooms'), api.get('/beds'),
          api.get('/doctors'), api.get('/diagnosis'),
        ]);
        setPatients(pRes.data.filter(p => !p.ADMITTED));
        setRooms(rRes.data);
        setBeds(bRes.data);
        setDoctors(dRes.data);
        setDiagnoses(dgRes.data);
      } catch (e) { Alert.alert('Error', 'Could not load data'); }
    };
    load();
  }, []);

  const filteredPats = patients.filter(p =>
    (p.FNAME + ' ' + p.LNAME).toLowerCase().includes(patSearch.toLowerCase()) ||
    String(p.CASENUM).includes(patSearch)
  );

  const handleSubmit = async () => {
    if (!form.CASENUM || !form.ROOMID || !form.BEDID || !form.DOCID || !form.ADMITTINGDIAGNOSIS) {
      Alert.alert('Validation', 'Please fill in all required fields.'); return;
    }
    setSaving(true);
    try {
      await api.post('/admitting', form);
      Alert.alert('✅ Success', 'Patient admitted successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (e) {
      Alert.alert('❌ Error', e.response?.data?.error || 'Failed to admit patient');
    }
    setSaving(false);
  };

  // Step indicator
  const StepBar = () => (
    <View style={styles.stepBar}>
      {STEPS.map((s, i) => {
        const n = i + 1;
        const done = step > n;
        const cur = step === n;
        return (
          <TouchableOpacity key={s} style={styles.stepItem} onPress={() => { if (n < step) setStep(n); }}>
            <View style={[styles.stepCircle, done && styles.stepDone, cur && styles.stepCurrent]}>
              <Text style={[styles.stepNum, (done || cur) && { color: '#fff' }]}>{done ? '✓' : n}</Text>
            </View>
            <Text numberOfLines={1} style={[styles.stepLabel, cur && { color: '#0ea5e9', fontWeight: 'bold' }]}>{s}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  // Mini patient summary
  const SummaryBar = () => selectedPatient ? (
    <View style={styles.summary}>
      <Text style={styles.summaryText}>👤 {selectedPatient.FNAME} {selectedPatient.LNAME} · Case #{selectedPatient.CASENUM}
        {selectedRoom ? ` · 🏥 ${selectedRoom.RNAME}` : ''}
        {selectedBed ? ` · Bed ${selectedBed.BEDNUM}` : ''}
        {selectedDoc ? ` · 👨‍⚕️ ${selectedDoc.DOCNAME}` : ''}
      </Text>
    </View>
  ) : null;

  return (
    <View style={styles.container}>
      <StepBar />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 80 }}>

        {/* ── STEP 1: Patient ── */}
        {step === 1 && (
          <>
            <Text style={styles.heading}>👤 Select Patient</Text>
            <Text style={styles.label}>Search Patient *</Text>
            <TextInput style={styles.input} placeholderTextColor="#476" placeholder="Name or Case #..."
              value={patSearch} onChangeText={setPatSearch} />
            {patSearch.length > 0 && filteredPats.slice(0, 6).map(p => (
              <TouchableOpacity key={p.CASENUM} style={[styles.suggestion, form.CASENUM == p.CASENUM && styles.suggestionSelected]}
                onPress={() => { set('CASENUM', p.CASENUM); setPatSearch(''); }}>
                <Text style={styles.suggestionTitle}>{p.FNAME} {p.LNAME}</Text>
                <Text style={styles.suggestionSub}>Case #{p.CASENUM} · {p.GENDER}</Text>
              </TouchableOpacity>
            ))}
            {selectedPatient && (
              <View style={styles.selectedBox}>
                <Text style={styles.selectedTitle}>✅ {selectedPatient.FNAME} {selectedPatient.LNAME}</Text>
                <Text style={styles.selectedSub}>Case #{selectedPatient.CASENUM} · {selectedPatient.GENDER} · {selectedPatient.CIVILSTATUS}</Text>
                <Text style={styles.selectedSub}>📍 {selectedPatient.PADD}</Text>
                <TouchableOpacity onPress={() => set('CASENUM', '')} style={{ marginTop: 6 }}>
                  <Text style={{ color: '#f87171', fontWeight: 'bold' }}>✕ Change Patient</Text>
                </TouchableOpacity>
              </View>
            )}
            <Text style={styles.label}>Date of Admission *</Text>
            <TextInput style={styles.input} placeholderTextColor="#475569" value={form.DATEADMIT}
              onChangeText={v => set('DATEADMIT', v)} placeholder="YYYY-MM-DD" />
            <TouchableOpacity style={[styles.nextBtn, !form.CASENUM && styles.nextBtnDisabled]}
              disabled={!form.CASENUM} onPress={() => setStep(2)}>
              <Text style={styles.nextBtnText}>Next → Room & Bed</Text>
            </TouchableOpacity>
          </>
        )}

        {/* ── STEP 2: Room & Bed ── */}
        {step === 2 && (
          <>
            <SummaryBar />
            <Text style={styles.heading}>🏥 Assign Room & Bed</Text>
            <Text style={styles.label}>Select Room *</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
              {rooms.map(r => {
                const avail = beds.filter(b => b.ROOMID === r.ROOMID && b.STATUS === 'Available').length;
                return (
                  <TouchableOpacity key={r.ROOMID} onPress={() => { set('ROOMID', r.ROOMID); set('BEDID', ''); }}
                    style={[styles.chip, form.ROOMID == r.ROOMID && styles.chipActive, avail === 0 && { opacity: 0.45 }]}>
                    <Text style={[styles.chipTxt, form.ROOMID == r.ROOMID && { color: '#fff' }]}>{r.RNAME}</Text>
                    <Text style={{ color: avail > 0 ? '#4ade80' : '#f87171', fontSize: 11, fontWeight: 'bold' }}>{avail} free</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
            {form.ROOMID ? (
              <>
                <Text style={styles.label}>Select Bed *</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                  {availBeds.length === 0
                    ? <Text style={{ color: '#f87171' }}>❌ No available beds in this room.</Text>
                    : availBeds.map(b => (
                      <TouchableOpacity key={b.BEDID} onPress={() => set('BEDID', b.BEDID)}
                        style={[styles.bedChip, form.BEDID == b.BEDID && styles.bedChipActive]}>
                        <Text style={[styles.bedChipTxt, form.BEDID == b.BEDID && { color: '#fff' }]}>Bed {b.BEDNUM}</Text>
                      </TouchableOpacity>
                    ))}
                </View>
              </>
            ) : <Text style={{ color: '#94a3b8', marginBottom: 12 }}>← Select a room first</Text>}
            <View style={styles.navRow}>
              <TouchableOpacity style={styles.backBtn} onPress={() => setStep(1)}>
                <Text style={styles.backBtnTxt}>← Back</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.nextBtn, !form.BEDID && styles.nextBtnDisabled]} disabled={!form.BEDID} onPress={() => setStep(3)}>
                <Text style={styles.nextBtnText}>Next → Physician</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* ── STEP 3: Physician & Diagnosis ── */}
        {step === 3 && (
          <>
            <SummaryBar />
            <Text style={styles.heading}>👨‍⚕️ Physician & Diagnosis</Text>
            <Text style={styles.label}>Attending Physician *</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
              {doctors.map(d => (
                <TouchableOpacity key={d.DOCID} onPress={() => set('DOCID', d.DOCID)}
                  style={[styles.chip, form.DOCID == d.DOCID && styles.chipActive]}>
                  <Text style={[styles.chipTxt, form.DOCID == d.DOCID && { color: '#fff' }]}>{d.DOCNAME}</Text>
                  <Text style={{ color: '#94a3b8', fontSize: 11 }}>{d.DOCFIELDS}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.label}>Admitting Diagnosis *</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 12 }}>
              {diagnoses.map(d => (
                <TouchableOpacity key={d.DIAGNOSISID} onPress={() => set('ADMITTINGDIAGNOSIS', d.DIAGNOSIS)}
                  style={[styles.chip, form.ADMITTINGDIAGNOSIS === d.DIAGNOSIS && styles.chipActive]}>
                  <Text style={[styles.chipTxt, form.ADMITTINGDIAGNOSIS === d.DIAGNOSIS && { color: '#fff' }]}>{d.DIAGNOSIS}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.label}>Admitting Clerk</Text>
            <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="Staff name"
              value={form.ADMITTINGCLERK} onChangeText={v => set('ADMITTINGCLERK', v)} />
            <Text style={styles.label}>Referred By</Text>
            <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="Doctor / Clinic name"
              value={form.REFERREDBY} onChangeText={v => set('REFERREDBY', v)} />
            <Text style={styles.label}>PhilHealth</Text>
            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
              {['Not a Member', 'PhilHealth Member'].map((o, i) => (
                <TouchableOpacity key={o} style={[styles.bedChip, form.PHILHEALTH === i && styles.bedChipActive]}
                  onPress={() => set('PHILHEALTH', i)}>
                  <Text style={[styles.bedChipTxt, form.PHILHEALTH === i && { color: '#fff' }]}>{o}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.navRow}>
              <TouchableOpacity style={styles.backBtn} onPress={() => setStep(2)}><Text style={styles.backBtnTxt}>← Back</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.nextBtn, (!form.DOCID || !form.ADMITTINGDIAGNOSIS) && styles.nextBtnDisabled]}
                disabled={!form.DOCID || !form.ADMITTINGDIAGNOSIS} onPress={() => setStep(4)}>
                <Text style={styles.nextBtnText}>Next → Confirm</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {/* ── STEP 4: Confirm ── */}
        {step === 4 && (
          <>
            <Text style={styles.heading}>✅ Confirm Admission</Text>
            <View style={styles.confirmBox}>
              {[
                { label: 'Patient', value: `${selectedPatient?.FNAME} ${selectedPatient?.LNAME}`, icon: '👤' },
                { label: 'Case No.', value: form.CASENUM, icon: '🪪' },
                { label: 'Date', value: form.DATEADMIT, icon: '📅' },
                { label: 'Room', value: selectedRoom?.RNAME || '—', icon: '🏥' },
                { label: 'Bed', value: selectedBed ? `Bed ${selectedBed.BEDNUM}` : '—', icon: '🛏️' },
                { label: 'Physician', value: selectedDoc?.DOCNAME || '—', icon: '👨‍⚕️' },
                { label: 'Diagnosis', value: form.ADMITTINGDIAGNOSIS || '—', icon: '🔬' },
                { label: 'Clerk', value: form.ADMITTINGCLERK || '—', icon: '📋' },
                { label: 'Referred By', value: form.REFERREDBY || '—', icon: '📌' },
              ].map(r => (
                <View key={r.label} style={styles.confirmRow}>
                  <Text style={styles.confirmLabel}>{r.icon} {r.label}</Text>
                  <Text style={styles.confirmValue}>{r.value}</Text>
                </View>
              ))}
            </View>
            <View style={styles.navRow}>
              <TouchableOpacity style={styles.backBtn} onPress={() => setStep(3)}><Text style={styles.backBtnTxt}>← Back</Text></TouchableOpacity>
              <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} disabled={saving}>
                {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitBtnTxt}>🏥 Confirm & Admit</Text>}
              </TouchableOpacity>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  stepBar: { flexDirection: 'row', backgroundColor: '#1e293b', padding: 12, borderBottomWidth: 1, borderBottomColor: '#334155' },
  stepItem: { flex: 1, alignItems: 'center', gap: 4 },
  stepCircle: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#0f172a', borderWidth: 2, borderColor: '#334155', justifyContent: 'center', alignItems: 'center' },
  stepDone: { backgroundColor: '#0ea5e9', borderColor: '#0ea5e9' },
  stepCurrent: { backgroundColor: '#0ea5e930', borderColor: '#0ea5e9' },
  stepNum: { color: '#94a3b8', fontWeight: 'bold', fontSize: 12 },
  stepLabel: { color: '#64748b', fontSize: 10, textAlign: 'center' },
  summary: { backgroundColor: '#0ea5e915', padding: 10, borderRadius: 8, marginBottom: 14, borderWidth: 1, borderColor: '#0ea5e940' },
  summaryText: { color: '#38bdf8', fontSize: 12, lineHeight: 18 },
  heading: { fontSize: 17, fontWeight: 'bold', color: '#f8fafc', marginBottom: 16 },
  label: { color: '#94a3b8', fontSize: 13, marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: '#1e293b', color: '#f1f5f9', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#334155', fontSize: 15, marginBottom: 4 },
  suggestion: { backgroundColor: '#1e293b', padding: 12, borderRadius: 8, marginBottom: 4, borderWidth: 1, borderColor: '#334155' },
  suggestionSelected: { borderColor: '#0ea5e9', backgroundColor: '#0ea5e920' },
  suggestionTitle: { color: '#e2e8f0', fontSize: 15, fontWeight: '600' },
  suggestionSub: { color: '#94a3b8', fontSize: 12 },
  selectedBox: { backgroundColor: '#0ea5e915', padding: 14, borderRadius: 10, marginVertical: 8, borderWidth: 1, borderColor: '#0ea5e940' },
  selectedTitle: { color: '#38bdf8', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  selectedSub: { color: '#7dd3fc', fontSize: 13, marginBottom: 2 },
  chip: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155', borderRadius: 10, padding: 12, marginRight: 8, minWidth: 120, alignItems: 'center' },
  chipActive: { borderColor: '#0ea5e9', backgroundColor: '#0ea5e9' },
  chipTxt: { color: '#e2e8f0', fontWeight: '600', fontSize: 13, textAlign: 'center', marginBottom: 4 },
  bedChip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 8, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  bedChipActive: { borderColor: '#0ea5e9', backgroundColor: '#0ea5e9' },
  bedChipTxt: { color: '#e2e8f0', fontWeight: '600' },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  backBtn: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155', borderRadius: 10, paddingHorizontal: 18, paddingVertical: 13 },
  backBtnTxt: { color: '#94a3b8', fontWeight: 'bold', fontSize: 14 },
  nextBtn: { backgroundColor: '#0ea5e9', borderRadius: 10, paddingHorizontal: 18, paddingVertical: 13 },
  nextBtnDisabled: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  nextBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  confirmBox: { backgroundColor: '#1e293b', borderRadius: 12, padding: 16, marginBottom: 20, borderWidth: 1, borderColor: '#334155' },
  confirmRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#0f172a' },
  confirmLabel: { color: '#94a3b8', fontSize: 13 },
  confirmValue: { color: '#f8fafc', fontWeight: 'bold', fontSize: 13, flex: 1, textAlign: 'right' },
  submitBtn: { backgroundColor: '#eab308', borderRadius: 10, paddingHorizontal: 18, paddingVertical: 14 },
  submitBtnTxt: { color: '#000', fontWeight: 'bold', fontSize: 15 },
});
