import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Alert, ActivityIndicator
} from 'react-native';
import api from '../api';

const TABS = ['Basic Info', 'Other Info', 'Insurance'];

// Exact column names matching tblpatient DB schema
const EMPTY_FORM = {
  FNAME: '', LNAME: '', MNAME: '',
  PADD: '',       // Permanent Address
  TELNO: '',      // Telephone / Contact #
  GENDER: 'Male',
  DBIRTH: '',     // Date of Birth
  CIVILSTATUS: 'Single',
  BIRTHPLACE: '',
  NATIONALITY: 'Filipino',
  RELIGION: '',
  OCCUPATION: '',
  FATHER: '', FATHERADD: '', FATHERTEL: '',
  MOTHER: '', MOTHERADD: '', MOTHERTEL: '',
  SPOUSE: '', SPOUSEADD: '', SPOUSETEL: '',
  HOPITALIZATIONPLAN: '',
  HEALTHINSURANCE: '',
  PHIC: '',
  PHILHEALTH: 0,
};

function ToggleGroup({ options, value, onChange }) {
  return (
    <View style={styles.toggleRow}>
      {options.map(o => (
        <TouchableOpacity key={o} style={[styles.toggle, value === o && styles.toggleActive]} onPress={() => onChange(o)}>
          <Text style={[styles.toggleText, value === o && styles.toggleTextActive]}>{o}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function Field({ label, children }) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

export default function AddPatientScreen({ navigation }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [tab, setTab] = useState(0);
  const [saving, setSaving] = useState(false);

  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));
  const inp = (key, opts = {}) => (
    <TextInput
      style={[styles.input, opts.multiline && { height: 70 }]}
      placeholderTextColor="#475569"
      value={String(form[key] ?? '')}
      onChangeText={v => set(key, v)}
      multiline={opts.multiline}
      keyboardType={opts.keyboard || 'default'}
      placeholder={opts.placeholder || ''}
    />
  );

  const handleSave = async () => {
    if (!form.FNAME.trim() || !form.LNAME.trim()) {
      Alert.alert('Validation', 'First name and last name are required.');
      return;
    }
    if (!form.PADD.trim()) {
      Alert.alert('Validation', 'Permanent address is required.');
      return;
    }
    setSaving(true);
    try {
      const payload = { ...form };
      // Don't send ADMITTED — backend handles it
      delete payload.ADMITTED;
      await api.post('/patients', payload);
      Alert.alert('✅ Success', 'Patient registered successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to save. Check server.';
      Alert.alert('❌ Error', msg);
    }
    setSaving(false);
  };

  return (
    <View style={styles.container}>
      {/* Tab bar */}
      <View style={styles.tabBar}>
        {TABS.map((t, i) => (
          <TouchableOpacity key={t} style={[styles.tabBtn, tab === i && styles.tabBtnActive]} onPress={() => setTab(i)}>
            <Text style={[styles.tabText, tab === i && styles.tabTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 80 }}>

        {/* ── BASIC INFO ── */}
        {tab === 0 && (
          <>
            <Field label="First Name *">{inp('FNAME', { placeholder: 'Enter first name' })}</Field>
            <Field label="Last Name *">{inp('LNAME', { placeholder: 'Enter last name' })}</Field>
            <Field label="Middle Name">{inp('MNAME', { placeholder: 'Enter middle name' })}</Field>

            <Field label="Gender">
              <ToggleGroup options={['Male', 'Female']} value={form.GENDER} onChange={v => set('GENDER', v)} />
            </Field>

            <Field label="Date of Birth (YYYY-MM-DD)">{inp('DBIRTH', { placeholder: 'e.g. 1990-01-15' })}</Field>

            <Field label="Civil Status">
              <ToggleGroup options={['Single', 'Married', 'Widowed', 'Separated']} value={form.CIVILSTATUS} onChange={v => set('CIVILSTATUS', v)} />
            </Field>

            <Field label="Permanent Address *">{inp('PADD', { placeholder: 'Complete address', multiline: true })}</Field>
            <Field label="Telephone / Contact #">{inp('TELNO', { placeholder: '09XX-XXX-XXXX', keyboard: 'phone-pad' })}</Field>
            <Field label="Place of Birth">{inp('BIRTHPLACE', { placeholder: 'City/Municipality' })}</Field>
            <Field label="Nationality">{inp('NATIONALITY')}</Field>
            <Field label="Religion">{inp('RELIGION')}</Field>
            <Field label="Occupation">{inp('OCCUPATION')}</Field>
          </>
        )}

        {/* ── OTHER INFO ── */}
        {tab === 1 && (
          <>
            <Text style={styles.sectionHead}>Father's Information</Text>
            <Field label="Father's Name">{inp('FATHER')}</Field>
            <Field label="Father's Address">{inp('FATHERADD')}</Field>
            <Field label="Father's Tel">{inp('FATHERTEL', { keyboard: 'phone-pad' })}</Field>

            <Text style={styles.sectionHead}>Mother's Information</Text>
            <Field label="Mother's Name">{inp('MOTHER')}</Field>
            <Field label="Mother's Address">{inp('MOTHERADD')}</Field>
            <Field label="Mother's Tel">{inp('MOTHERTEL', { keyboard: 'phone-pad' })}</Field>

            <Text style={styles.sectionHead}>Spouse Information</Text>
            <Field label="Spouse's Name">{inp('SPOUSE')}</Field>
            <Field label="Spouse's Address">{inp('SPOUSEADD')}</Field>
            <Field label="Spouse's Tel">{inp('SPOUSETEL', { keyboard: 'phone-pad' })}</Field>
          </>
        )}

        {/* ── INSURANCE ── */}
        {tab === 2 && (
          <>
            <Field label="Hospitalization Plan (Company/Industrial Name)">
              {inp('HOPITALIZATIONPLAN', { placeholder: 'Plan name' })}
            </Field>
            <Field label="Health Insurance Name">
              {inp('HEALTHINSURANCE', { placeholder: 'Insurance company' })}
            </Field>
            <Field label="PHIC / PhilHealth Number">
              {inp('PHIC', { placeholder: 'PhilHealth number' })}
            </Field>
            <Field label="PHIC Coverage">
              <ToggleGroup
                options={['None', 'Member', 'SSS', 'SSS Dep.', 'GSIS', 'GSIS Dep.']}
                value={['None', 'Member', 'SSS', 'SSS Dep.', 'GSIS', 'GSIS Dep.'][form.PHILHEALTH] || 'None'}
                onChange={v => set('PHILHEALTH', ['None', 'Member', 'SSS', 'SSS Dep.', 'GSIS', 'GSIS Dep.'].indexOf(v))}
              />
            </Field>
          </>
        )}
      </ScrollView>

      {/* Bottom nav buttons */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.navBtn} onPress={() => setTab(Math.max(0, tab - 1))} disabled={tab === 0}>
          <Text style={[styles.navBtnText, tab === 0 && { color: '#334155' }]}>← Back</Text>
        </TouchableOpacity>

        {tab < TABS.length - 1 ? (
          <TouchableOpacity style={styles.navBtn} onPress={() => setTab(tab + 1)}>
            <Text style={styles.navBtnText}>Next →</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={saving}>
            {saving
              ? <ActivityIndicator color="#fff" />
              : <Text style={styles.saveBtnText}>💾 Save Patient</Text>}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },

  // Tab bar
  tabBar: { flexDirection: 'row', backgroundColor: '#1e293b', borderBottomWidth: 1, borderBottomColor: '#334155' },
  tabBtn: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  tabBtnActive: { borderBottomWidth: 2, borderBottomColor: '#0ea5e9' },
  tabText: { color: '#64748b', fontWeight: '600', fontSize: 13 },
  tabTextActive: { color: '#38bdf8' },

  // Fields
  sectionHead: { color: '#38bdf8', fontWeight: 'bold', fontSize: 15, marginTop: 20, marginBottom: 8, borderBottomWidth: 1, borderBottomColor: '#1e293b', paddingBottom: 6 },
  fieldWrap: { marginBottom: 16 },
  label: { color: '#94a3b8', fontSize: 13, marginBottom: 6 },
  input: { backgroundColor: '#1e293b', color: '#f1f5f9', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#334155', fontSize: 15 },

  // Toggle
  toggleRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  toggle: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  toggleActive: { backgroundColor: '#0ea5e9', borderColor: '#0ea5e9' },
  toggleText: { color: '#64748b', fontSize: 13, fontWeight: '600' },
  toggleTextActive: { color: '#fff' },

  // Footer
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#0f172a', borderTopWidth: 1, borderTopColor: '#1e293b' },
  navBtn: { paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  navBtnText: { color: '#38bdf8', fontWeight: 'bold', fontSize: 15 },
  saveBtn: { backgroundColor: '#0ea5e9', paddingHorizontal: 24, paddingVertical: 14, borderRadius: 12 },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});
