import { Feather, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { auth } from '../../config/firebase';

const SOFT_BLACK = '#1E1E1E';
const MUTED_TEXT = '#64748B';
const BORDER_COLOR = '#F1F5F9';

export default function RegisterScreen({ navigation }: any) {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [kataSandi, setKataSandi] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleDaftar = async () => {
    if (!nama || !email || !kataSandi) {
      Alert.alert('Data Belum Lengkap', 'Mohon lengkapi formulir pendaftaran.');
      return;
    }
    setIsLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, kataSandi);
      Alert.alert('Berhasil', 'Akun To do List Anda sudah siap!', [{ text: 'Masuk Sekarang', onPress: () => navigation.navigate('Login') }]);
    } catch (error: any) {
      Alert.alert('Gagal Daftar', 'Terjadi kesalahan atau email sudah terdaftar.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" />
        <LinearGradient colors={['#FFFFFF', '#F8FAFC', '#F1F5F9']} style={StyleSheet.absoluteFill} />
        
        <SafeAreaView style={styles.container}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.inner}>
            
            {/* HEADER KONSISTEN - LOGO & NAMA SAMA DENGAN LOGIN */}
            <Animated.View entering={FadeInDown.duration(800).springify()} style={styles.header}>
              <View style={styles.logoBadge}>
                <Ionicons name="checkmark-done" size={38} color="white" />
              </View>
              <Text style={styles.appName}>To do List</Text>
              <Text style={styles.subAppName}>Mari mulai hidup lebih produktif.</Text>
            </Animated.View>

            <Animated.View entering={FadeInUp.delay(200).duration(800).springify()} style={styles.card}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>NAMA LENGKAP</Text>
                <View style={styles.inputWrapper}>
                  <Feather name="user" size={18} color={MUTED_TEXT} />
                  <TextInput placeholder="Nama Anda" placeholderTextColor="#CBD5E1" style={styles.input} value={nama} onChangeText={setNama} />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>EMAIL</Text>
                <View style={styles.inputWrapper}>
                  <Feather name="mail" size={18} color={MUTED_TEXT} />
                  <TextInput placeholder="nama@email.com" placeholderTextColor="#CBD5E1" style={styles.input} value={email} onChangeText={setEmail} autoCapitalize="none" />
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>KATA SANDI</Text>
                <View style={styles.inputWrapper}>
                  <Feather name="lock" size={18} color={MUTED_TEXT} />
                  <TextInput placeholder="Minimal 6 karakter" placeholderTextColor="#CBD5E1" style={styles.input} secureTextEntry value={kataSandi} onChangeText={setKataSandi} />
                </View>
              </View>

              <TouchableOpacity activeOpacity={0.9} onPress={handleDaftar} disabled={isLoading} style={styles.btnDaftar}>
                {isLoading ? <ActivityIndicator color="white" /> : <Text style={styles.btnText}>Daftar Akun</Text>}
              </TouchableOpacity>
            </Animated.View>

            <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.footerLink}>
              <Text style={styles.footerTeks}>Sudah punya akun? <Text style={styles.teksBold}>Masuk</Text></Text>
            </TouchableOpacity>

          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { flex: 1, paddingHorizontal: 30, justifyContent: 'center' },
  header: { alignItems: 'center', marginBottom: 35 },
  logoBadge: { width: 75, height: 75, backgroundColor: SOFT_BLACK, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginBottom: 15, shadowColor: SOFT_BLACK, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.15, shadowRadius: 15, elevation: 8 },
  appName: { fontSize: 32, fontWeight: '900', color: SOFT_BLACK, letterSpacing: -1.5 },
  subAppName: { fontSize: 15, color: MUTED_TEXT, marginTop: 5, textAlign: 'center' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 24, padding: 24, width: '100%', shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 2, borderWidth: 1, borderColor: BORDER_COLOR },
  inputGroup: { marginBottom: 18 },
  label: { fontSize: 11, fontWeight: '800', color: SOFT_BLACK, marginBottom: 8, letterSpacing: 1 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8FAFC', borderRadius: 12, paddingHorizontal: 15, height: 56, borderWidth: 1, borderColor: '#F1F5F9' },
  input: { flex: 1, marginLeft: 12, fontSize: 16, color: SOFT_BLACK, fontWeight: '500' },
  btnDaftar: { backgroundColor: SOFT_BLACK, height: 58, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  btnText: { color: 'white', fontSize: 16, fontWeight: '700' },
  footerLink: { marginTop: 25, alignItems: 'center' },
  footerTeks: { fontSize: 14, color: MUTED_TEXT },
  teksBold: { color: SOFT_BLACK, fontWeight: '800' }
});