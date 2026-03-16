import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  FlatList, Alert, ActivityIndicator, ScrollView, RefreshControl
} from 'react-native';
import api from '../api';
import { Ionicons } from '@expo/vector-icons';

const EMPTY = { RNAME: '', RBEDNUM: '', DIAGNOSIS: '', STATION: '', DOCTOR: '', ROOMTYPE: 'Private', RPRICE: '' };

export default function RoomsScreen({ navigation }) {
  const [rooms, setRooms] = useState([]);
  const [beds, setBeds] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const load = async () => {
    setRefreshing(true);
    try {
      const [rRes, bRes, dRes] = await Promise.all([api.get('/rooms'), api.get('/beds'), api.get('/doctors')]);
      setRooms(rRes.data); setBeds(bRes.data); setDoctors(dRes.data);
    } catch (e) { Alert.alert('Error', 'Could not load rooms'); }
    setRefreshing(false);
  };

  useEffect(() => { load(); }, []);

  const set = (k, v) => setForm(prev => ({ ...prev, [k]: v }));
  const getBeds = (id) => beds.filter(b => b.ROOMID === id);
  const getAvail = (id) => beds.filter(b => b.ROOMID === id && b.STATUS === 'Available').length;

  const specializations = [...new Set(doctors.map(d => d.DOCFIELDS))];

  const handleEdit = () => {
    const room = rooms.find(r => r.ROOMID === selectedId);
    if (room) {
      setForm({ RNAME: room.RNAME, RBEDNUM: room.RBEDNUM, DIAGNOSIS: room.DIAGNOSIS || '',
        STATION: String(room.STATION), DOCTOR: room.DOCTOR || '', ROOMTYPE: room.ROOMTYPE, RPRICE: String(room.RPRICE || '') });
      setIsEdit(true); setShowForm(true);
    }
  };

  const handleDelete = () => {
    Alert.alert('Delete Room', 'Are you sure? This will also delete its beds.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try {
          await api.delete(`/rooms/${selectedId}`);
          setSelectedId(null); load();
        } catch (e) { Alert.alert('Error', 'Could not delete room'); }
      }}
    ]);
  };

  const handleSave = async () => {
    if (!form.RNAME || !form.RBEDNUM || !form.STATION || !form.RPRICE) {
      Alert.alert('Validation', 'Room Name, No. of Beds, Station and Price are required.'); return;
    }
    setSaving(true);
    try {
      if (isEdit) await api.put(`/rooms/${selectedId}`, form);
      else await api.post('/rooms', form);
      setShowForm(false); setIsEdit(false); setForm(EMPTY); setSelectedId(null); load();
    } catch (e) { Alert.alert('Error', e.response?.data?.error || 'Save failed'); }
    setSaving(false);
  };

  const filtered = rooms.filter(r =>
    search === '' ||
    r.RNAME.toLowerCase().includes(search.toLowerCase()) ||
    r.ROOMTYPE.toLowerCase().includes(search.toLowerCase()) ||
    String(r.STATION).includes(search) ||
    r.DIAGNOSIS?.toLowerCase().includes(search.toLowerCase())
  );

  if (showForm) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, paddingBottom: 80 }}>
        <View style={styles.formHeader}>
          <Text style={styles.formTitle}>🏥 {isEdit ? 'Edit Room' : 'Add New Room / Ward'}</Text>
          <TouchableOpacity onPress={() => { setShowForm(false); setIsEdit(false); setForm(EMPTY); }}>
            <Ionicons name="close" size={26} color="#94a3b8" />
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Room Name *</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="e.g. Room 101" value={form.RNAME} onChangeText={v => set('RNAME', v)} />

        <Text style={styles.label}>Room Type *</Text>
        <View style={styles.toggleRow}>
          {['Private', 'Ward'].map(t => (
            <TouchableOpacity key={t} style={[styles.toggle, form.ROOMTYPE === t && styles.toggleActive]}
              onPress={() => set('ROOMTYPE', t)}>
              <Text style={[styles.toggleTxt, form.ROOMTYPE === t && { color: '#fff' }]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>No. of Beds *</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" keyboardType="numeric" value={String(form.RBEDNUM)} onChangeText={v => set('RBEDNUM', v)} />

        <Text style={styles.label}>Station *</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" placeholder="e.g. 1" value={String(form.STATION)} onChangeText={v => set('STATION', v)} />

        {form.ROOMTYPE === 'Ward' && (
          <>
            <Text style={styles.label}>Doctor Specialization (Ward)</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
              {specializations.map(s => (
                <TouchableOpacity key={s} style={[styles.pill, form.DOCTOR === s && styles.pillActive]} onPress={() => set('DOCTOR', s)}>
                  <Text style={[styles.pillTxt, form.DOCTOR === s && { color: '#fff' }]}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        <Text style={styles.label}>Description</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" value={form.DIAGNOSIS} onChangeText={v => set('DIAGNOSIS', v)} />

        <Text style={styles.label}>Price per Day (₱) *</Text>
        <TextInput style={styles.input} placeholderTextColor="#475569" keyboardType="decimal-pad" placeholder="e.g. 500" value={String(form.RPRICE)} onChangeText={v => set('RPRICE', v)} />

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 24 }}>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => { setShowForm(false); setIsEdit(false); setForm(EMPTY); }}>
            <Text style={{ color: '#94a3b8', fontWeight: 'bold' }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.saveBtn, { flex: 1 }]} onPress={handleSave} disabled={saving}>
            {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnTxt}>💾 Save Room</Text>}
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search bar */}
      <View style={styles.topBar}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={16} color="#94a3b8" />
          <TextInput style={styles.searchInput} placeholderTextColor="#94a3b8"
            placeholder="Search rooms..." value={search} onChangeText={setSearch} />
        </View>
      </View>

      {/* Room List */}
      <FlatList
        data={filtered}
        keyExtractor={item => String(item.ROOMID)}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} tintColor="#8b5cf6" />}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 180 }}
        ListEmptyComponent={<Text style={styles.empty}>No rooms found.</Text>}
        renderItem={({ item }) => {
          const avail = getAvail(item.ROOMID);
          const roomBeds = getBeds(item.ROOMID);
          const isSelected = selectedId === item.ROOMID;
          return (
            <TouchableOpacity style={[styles.card, isSelected && styles.cardSelected]}
              onPress={() => setSelectedId(isSelected ? null : item.ROOMID)}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
                <Text style={[styles.roomName, isSelected && { color: '#fff' }]}>{item.RNAME}</Text>
                <View style={[styles.typeBadge, { backgroundColor: item.ROOMTYPE === 'Ward' ? '#8b5cf620' : '#0ea5e920' }]}>
                  <Text style={{ color: item.ROOMTYPE === 'Ward' ? '#a78bfa' : '#38bdf8', fontSize: 11, fontWeight: 'bold' }}>{item.ROOMTYPE}</Text>
                </View>
              </View>
              <Text style={[styles.roomDetail, isSelected && { color: '#bfdbfe' }]}>
                Room ID: {item.ROOMID} · Station: {item.STATION} · ₱{parseFloat(item.RPRICE || 0).toLocaleString()}/day
              </Text>
              {item.DIAGNOSIS ? <Text style={[styles.roomDetail, isSelected && { color: '#bfdbfe' }]}>📋 {item.DIAGNOSIS}</Text> : null}
              {/* Bed chips */}
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 8 }}>
                {roomBeds.map(b => (
                  <View key={b.BEDID} style={[styles.bedChip, { backgroundColor: b.STATUS === 'Available' ? '#22c55e25' : '#f8717125' }]}>
                    <Text style={{ color: b.STATUS === 'Available' ? '#4ade80' : '#f87171', fontSize: 11, fontWeight: 'bold' }}>Bed {b.BEDNUM}</Text>
                  </View>
                ))}
              </View>
              <Text style={{ color: avail > 0 ? '#4ade80' : '#f87171', fontSize: 12, fontWeight: 'bold', marginTop: 6 }}>
                {avail}/{item.RBEDNUM} beds available
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      {/* Action buttons */}
      <View style={styles.actionBar}>
        <TouchableOpacity style={[styles.actionBtn, !selectedId && styles.actionBtnDisabled]} disabled={!selectedId} onPress={handleEdit}>
          <Text style={styles.actionBtnTxt}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.actionBtnRed, !selectedId && styles.actionBtnDisabled]} disabled={!selectedId} onPress={handleDelete}>
          <Text style={[styles.actionBtnTxt, { color: '#f87171' }]}>Delete</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={() => setSelectedId(null)}>
          <Text style={styles.actionBtnTxt}>Close</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.addBtn]} onPress={() => { setForm(EMPTY); setIsEdit(false); setShowForm(true); }}>
          <Text style={[styles.actionBtnTxt, { color: '#fff' }]}>+ Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  topBar: { padding: 12 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1e293b', borderRadius: 10, paddingHorizontal: 12, borderWidth: 1, borderColor: '#334155' },
  searchInput: { flex: 1, color: '#fff', paddingVertical: 12, paddingLeft: 8 },
  card: { backgroundColor: '#1e293b', padding: 14, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#334155' },
  cardSelected: { backgroundColor: '#0284c7', borderColor: '#0ea5e9' },
  roomName: { color: '#f8fafc', fontSize: 16, fontWeight: 'bold' },
  roomDetail: { color: '#94a3b8', fontSize: 12, marginTop: 2 },
  typeBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10 },
  bedChip: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  actionBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', padding: 12, backgroundColor: '#1e293b', borderTopWidth: 1, borderTopColor: '#334155', gap: 8 },
  actionBtn: { flex: 1, paddingVertical: 12, borderRadius: 10, backgroundColor: '#0f172a', borderWidth: 1, borderColor: '#334155', alignItems: 'center' },
  actionBtnDisabled: { opacity: 0.4 },
  actionBtnRed: { borderColor: '#7f1d1d' },
  addBtn: { backgroundColor: '#8b5cf6', borderColor: '#8b5cf6' },
  actionBtnTxt: { color: '#e2e8f0', fontWeight: 'bold', fontSize: 14 },
  empty: { color: '#94a3b8', textAlign: 'center', marginTop: 40, fontSize: 16 },
  // Form
  formHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  formTitle: { fontSize: 20, fontWeight: 'bold', color: '#f8fafc' },
  label: { color: '#94a3b8', fontSize: 13, marginBottom: 6, marginTop: 14 },
  input: { backgroundColor: '#1e293b', color: '#f1f5f9', borderRadius: 10, padding: 14, borderWidth: 1, borderColor: '#334155', fontSize: 15 },
  toggleRow: { flexDirection: 'row', gap: 10, marginBottom: 4 },
  toggle: { paddingHorizontal: 24, paddingVertical: 12, borderRadius: 20, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  toggleActive: { backgroundColor: '#8b5cf6', borderColor: '#8b5cf6' },
  toggleTxt: { color: '#64748b', fontWeight: 'bold', fontSize: 14 },
  pill: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 20, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155' },
  pillActive: { backgroundColor: '#8b5cf6', borderColor: '#8b5cf6' },
  pillTxt: { color: '#94a3b8', fontSize: 12, fontWeight: '600' },
  cancelBtn: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#334155', borderRadius: 10, paddingHorizontal: 18, paddingVertical: 14, alignItems: 'center' },
  saveBtn: { backgroundColor: '#8b5cf6', borderRadius: 10, padding: 16, alignItems: 'center' },
  saveBtnTxt: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
