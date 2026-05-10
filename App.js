import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, ScrollView, ActivityIndicator, Modal, StatusBar } from 'react-native';

export default function App() {
  const [fikir, setFikir] = useState('');
  const [cevap, setCevap] = useState('');
  const [yukleniyor, setYukleniyor] = useState(false);
  const [hak, setHak] = useState(3); 
  const [modalGorunur, setModalGorunur] = useState(false);

  const API_KEY = 'AIzaSyA92Yqw_YrhUxaYPBvU8x9oY6N9qdWWwM4'; 

  const argumanUret = async () => {
    if (hak <= 0) { setModalGorunur(true); return; }
    if (!fikir) return;
    setYukleniyor(true);
    setCevap('');

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `Sen antik bir kütüphanede yaşayan gıcık bir bilgesin. Şu fikri 3 maddede acımasızca çürüt: "${fikir}"` }] }]
        })
      });
      const data = await response.json();
      if (response.ok) {
        setCevap(data.candidates[0].content.parts[0].text);
        setHak(hak - 1);
      }
    } catch (e) { setCevap("Bağlantı hatası..."); }
    finally { setYukleniyor(false); }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.brand}>ANTİ-TEZ</Text>
        <View style={styles.hakBadge}><Text style={styles.hakSayi}>{hak} HAK</Text></View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TextInput
          style={styles.input}
          placeholder="İnandığın bir şeyi buraya yaz..."
          placeholderTextColor="#444"
          value={fikir}
          onChangeText={setFikir}
          multiline
        />
        <TouchableOpacity style={[styles.mainButton, hak <= 0 && {backgroundColor: '#222'}]} onPress={argumanUret}>
          {yukleniyor ? <ActivityIndicator color="#000" /> : <Text style={styles.buttonText}>HAKİKATİ ÖĞREN</Text>}
        </TouchableOpacity>
        {cevap ? <View style={styles.resultCard}><Text style={styles.resultText}>{cevap}</Text></View> : null}
      </ScrollView>

      <Modal visible={modalGorunur} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modalContent}>
            <Text style={{fontSize: 50}}>👁️</Text>
            <Text style={styles.modalTitle}>Sınırları Kaldır</Text>
            <Text style={styles.modalDesc}>Günlük hakkın doldu. Sınırsız bilgelik için mührü kır.</Text>
            <TouchableOpacity style={styles.subBtn} onPress={() => alert("Ödeme Sistemi Aktif Edilecek")}><Text style={{color:'#FFF', fontWeight:'bold'}}>Kilidi Aç - 2.99€ / Ay</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => setModalGorunur(false)}><Text style={{color:'#444', marginTop:15}}>Şimdilik Kalsın</Text></TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 25, paddingTop: 60, paddingBottom: 20, borderBottomWidth: 1, borderBottomColor: '#111' },
  brand: { color: '#FFB300', fontSize: 24, fontWeight: 'bold', letterSpacing: 2 },
  hakBadge: { backgroundColor: '#111', padding: 8, borderRadius: 10, borderWidth: 1, borderColor: '#333' },
  hakSayi: { color: '#FFB300', fontSize: 12, fontWeight: 'bold' },
  scrollContent: { padding: 25 },
  input: { backgroundColor: '#050505', color: '#EEE', padding: 20, borderRadius: 15, borderWidth: 1, borderColor: '#111', minHeight: 150, textAlignVertical: 'top' },
  mainButton: { backgroundColor: '#FFB300', paddingVertical: 18, borderRadius: 15, marginTop: 20, alignItems: 'center' },
  buttonText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  resultCard: { marginTop: 30, backgroundColor: '#080808', padding: 20, borderRadius: 15, borderLeftWidth: 3, borderLeftColor: '#FFB300' },
  resultText: { color: '#FFB300', fontSize: 16, lineHeight: 26, fontStyle: 'italic' },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.95)', justifyContent: 'center', padding: 30 },
  modalContent: { backgroundColor: '#0A0A0A', padding: 40, borderRadius: 25, alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  modalTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 10 },
  modalDesc: { color: '#666', textAlign: 'center', marginVertical: 20 },
  subBtn: { backgroundColor: '#1B5E20', paddingVertical: 15, width: '100%', alignItems: 'center', borderRadius: 12 }
});
