import { Feather, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useCallback, useState } from 'react';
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

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [kataSandi, setKataSandi] = useState('');
  const [isSandiTerlihat, setSandiTerlihat] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleMasuk = async () => {
    if (!email || !kataSandi) {
      Alert.alert('Masukan Kosong', 'Harap lengkapi email dan kata sandi Anda.');
      return;
    }
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, kataSandi);
    } catch (error: any) {
      Alert.alert('Gagal Masuk', 'Email atau kata sandi tidak sesuai.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSandiTerlihat = useCallback(() => {
    setSandiTerlihat((prev) => !prev);
  }, []);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" />
        <LinearGradient
          colors={['#FFFFFF', '#F8FAFC', '#F1F5F9']}
          style={StyleSheet.absoluteFill}
        />
        
        <SafeAreaView style={styles.container}>
          <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
            style={styles.inner}
          >
            {/* LOGO SECTION */}
            <Animated.View entering={FadeInDown.duration(800).springify()} style={styles.header}>
              <View style={styles.logoBadge}>
                <Ionicons name="checkmark-done" size={38} color="white" />
              </View>
              <Text style={styles.appName}>To do List</Text>
              <Text style={styles.subAppName}>Kelola tugas dengan ketenangan visual.</Text>
            </Animated.View>

            {/* FORM CARD */}
            <Animated.View entering={FadeInUp.delay(200).duration(800).springify()} style={styles.card}>
              
              {/* INPUT EMAIL */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>ALAMAT EMAIL</Text>
                <View style={styles.inputWrapper}>
                  <Feather name="mail" size={18} color={MUTED_TEXT} />
                  <TextInput
                    placeholder="nama@email.com"
                    placeholderTextColor="#CBD5E1"
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    autoCorrect={false}
                    autoComplete="email"
                  />
                </View>
              </View>

              {/* INPUT PASSWORD */}
              <View style={styles.inputGroup}>
                <View style={styles.labelRow}>
                  <Text style={styles.label}>KATA SANDI</Text>
                  <TouchableOpacity onPress={() => {}}>
                    <Text style={styles.lupaSandi}>Lupa?</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.inputWrapper}>
                  <Feather name="lock" size={18} color={MUTED_TEXT} />
                  <TextInput
                    placeholder="Masukkan sandi"
                    placeholderTextColor="#CBD5E1"
                    style={styles.input}
                    secureTextEntry={!isSandiTerlihat}
                    value={kataSandi}
                    onChangeText={setKataSandi}
                    autoCapitalize="none"
                    autoCorrect={false}
                    spellCheck={false}
                    textContentType="oneTimeCode" 
                  />
                  <TouchableOpacity 
                    onPress={toggleSandiTerlihat}
                    hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
                  >
                    <Ionicons 
                      name={isSandiTerlihat ? "eye-off" : "eye"} 
                      size={20} 
                      color={MUTED_TEXT} 
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <TouchableOpacity 
                activeOpacity={0.8} 
                onPress={handleMasuk} 
                disabled={isLoading}
                style={[styles.btnMasuk, isLoading && { opacity: 0.7 }]}
              >
                {isLoading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text style={styles.btnText}>Masuk Sekarang</Text>
                )}
              </TouchableOpacity>
            </Animated.View>

            <TouchableOpacity 
              onPress={() => navigation.navigate('Register')} 
              style={styles.footerLink}
            >
              <Text style={styles.footerTeks}>
                Belum punya akun? <Text style={styles.teksBold}>Daftar</Text>
              </Text>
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
  header: { alignItems: 'center', marginBottom: 40 },
  logoBadge: {
    width: 75,
    height: 75,
    backgroundColor: SOFT_BLACK,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    elevation: 8,
    shadowColor: SOFT_BLACK,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
  },
  appName: { fontSize: 32, fontWeight: '900', color: SOFT_BLACK, letterSpacing: -1.5 },
  subAppName: { fontSize: 15, color: MUTED_TEXT, marginTop: 5, textAlign: 'center' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    width: '100%',
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  inputGroup: { marginBottom: 20 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontSize: 11, fontWeight: '800', color: SOFT_BLACK, marginBottom: 8, letterSpacing: 1 },
  lupaSandi: { fontSize: 11, color: MUTED_TEXT, fontWeight: '600' },
  inputWrapper: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#F8FAFC', 
    borderRadius: 12, 
    paddingHorizontal: 15, 
    height: 56,
    borderWidth: 1,
    borderColor: '#F1F5F9'
  },
  input: { 
    flex: 1, 
    marginLeft: 12, 
    fontSize: 16, 
    color: SOFT_BLACK, 
    fontWeight: '500',
    paddingVertical: 5 // Supaya teks pas di tengah
  },
  btnMasuk: { 
    backgroundColor: SOFT_BLACK, 
    height: 58, 
    borderRadius: 14, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 10,
  },
  btnText: { color: 'white', fontSize: 16, fontWeight: '700' },
  footerLink: { marginTop: 30, alignItems: 'center' },
  footerTeks: { fontSize: 14, color: MUTED_TEXT },
  teksBold: { color: SOFT_BLACK, fontWeight: '800' }
});