import { Feather, Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { signOut } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import React, { memo, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { FadeInDown, LinearTransition, ZoomOut } from 'react-native-reanimated';

import { auth, db, storage } from '../../config/firebase';

const COLORS = {
  navy: '#0F172A',
  primary: '#4F46E5',
  azure: '#0EA5E9',
  bg: '#F8FAFC',
  white: '#FFFFFF',
  slate: '#64748B',
  danger: '#F43F5E',
  success: '#10B981',
  border: '#E2E8F0',
};

// --- COMPONENT: INPUT BAR ---
const InputBar = memo(({ onSave, loading, image, pickImage, setImage, editingTodo, onCancelEdit }: any) => {
  const [localTask, setLocalTask] = useState('');
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (editingTodo) {
      setLocalTask(editingTodo.text);
      setImage(editingTodo.imageUrl || null);
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setLocalTask('');
      setImage(null);
    }
  }, [editingTodo]);

  const handleSave = () => {
    if (!localTask.trim() && !image) return;
    onSave(localTask);
    setLocalTask('');
  };

  return (
    <View style={styles.inputWrapper}>
      <View style={styles.inputCard}>
        {image && (
          <View style={styles.previewContainer}>
            <Image source={{ uri: image }} style={styles.miniImgPreview} />
            <TouchableOpacity onPress={() => setImage(null)} style={styles.removeImgBtn}>
              <Ionicons name="close-circle" size={22} color={COLORS.danger} />
            </TouchableOpacity>
          </View>
        )}
        <View style={styles.inputRow}>
          <TouchableOpacity onPress={pickImage} style={styles.iconBtn}>
            <Feather name="image" size={22} color={image ? COLORS.primary : COLORS.slate} />
          </TouchableOpacity>
          <TextInput
            ref={inputRef}
            placeholder={editingTodo ? "Edit tugas..." : "Tulis tugas baru..."}
            placeholderTextColor={COLORS.slate}
            value={localTask}
            onChangeText={setLocalTask}
            style={styles.textInput}
            multiline={false}
          />
          {editingTodo && (
            <TouchableOpacity onPress={onCancelEdit} style={{marginRight: 10}}>
              <Feather name="x-circle" size={20} color={COLORS.slate} />
            </TouchableOpacity>
          )}
          <TouchableOpacity 
            onPress={handleSave} 
            disabled={loading || (!localTask.trim() && !image)}
            style={[styles.sendBtn, (!localTask.trim() && !image) && styles.disabledBtn, editingTodo && {backgroundColor: COLORS.success}]}
          >
            {loading ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <Ionicons name={editingTodo ? "checkmark" : "arrow-up"} size={24} color="white" />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
});

export default function HomeScreen() {
  const [todos, setTodos] = useState<any[]>([]);
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'undone' | 'done'>('all');
  const [editingTodo, setEditingTodo] = useState<any | null>(null);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) return "Selamat Pagi,";
    if (hour >= 11 && hour < 15) return "Selamat Siang,";
    if (hour >= 15 && hour < 18) return "Selamat Sore,";
    return "Selamat Malam,";
  }, []);

  // READ DATA
  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(collection(db, 'todos'), where('userId', '==', auth.currentUser.uid), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      setTodos(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
  }, []);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.5,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  // CREATE & UPDATE
  const saveTodo = async (text: string) => {
    setLoading(true);
    try {
      let imageUrl = image || "";
      if (image && !image.startsWith('http')) {
        const response = await fetch(image);
        const blob = await response.blob();
        const fileRef = ref(storage, `todos/${auth.currentUser?.uid}/${Date.now()}`);
        await uploadBytes(fileRef, blob);
        imageUrl = await getDownloadURL(fileRef);
      }

      if (editingTodo) {
        await updateDoc(doc(db, 'todos', editingTodo.id), { text, imageUrl, updatedAt: serverTimestamp() });
        setEditingTodo(null);
      } else {
        await addDoc(collection(db, 'todos'), {
          text, done: false, imageUrl, createdAt: serverTimestamp(), userId: auth.currentUser?.uid
        });
      }
      setImage(null);
      Keyboard.dismiss();
    } catch (e) {
      Alert.alert("Error", "Gagal menyimpan.");
    } finally {
      setLoading(false);
    }
  };

  const stats = useMemo(() => {
    const completed = todos.filter(t => t.done).length;
    return { 
      percent: todos.length > 0 ? (completed / todos.length) * 100 : 0, 
      total: todos.length, 
      completed 
    };
  }, [todos]);

  // FILTER LOGIC
  const filteredData = todos.filter(t => {
    if (filter === 'done') return t.done;
    if (filter === 'undone') return !t.done;
    return true;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <View style={{ flex: 1 }}>
          <FlatList
            data={filteredData}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            ListHeaderComponent={() => (
              <View style={styles.headerWrapper}>
                <View style={styles.topHeader}>
                  <View>
                    <Text style={styles.greet}>{greeting}</Text>
                    <Text style={styles.name}>Salwa ✨</Text>
                  </View>
                  <TouchableOpacity onPress={() => signOut(auth)} style={styles.logOutBtn}>
                    <Feather name="log-out" size={18} color={COLORS.danger} />
                  </TouchableOpacity>
                </View>

                <LinearGradient colors={[COLORS.primary, COLORS.azure]} style={styles.progressCard} start={{x:0, y:0}} end={{x:1, y:1}}>
                  <View style={styles.progInfo}>
                    <View>
                      <Text style={styles.progLabel}>Target Hari Ini</Text>
                      <Text style={styles.progSub}>{stats.completed}/{stats.total} Selesai</Text>
                    </View>
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{Math.round(stats.percent)}%</Text>
                    </View>
                  </View>
                  <View style={styles.track}>
                    <View style={[styles.fill, { width: `${stats.percent}%` }]} />
                  </View>
                </LinearGradient>

                <View style={styles.filterRow}>
                  {(['all', 'undone', 'done'] as const).map((f) => (
                    <TouchableOpacity 
                      key={f} 
                      onPress={() => setFilter(f)}
                      style={[styles.tab, filter === f && styles.tabActive]}
                    >
                      <Text style={[styles.tabText, filter === f && styles.tabTextActive]}>
                        {f === 'all' ? 'Semua' : f === 'undone' ? 'Belum Selesai' : 'Selesai'}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
            renderItem={({ item, index }) => (
              <Animated.View 
                entering={FadeInDown.delay(index * 50)} 
                exiting={ZoomOut} 
                layout={LinearTransition}
                style={[styles.taskCard, item.done && styles.taskDone]}
              >
                <TouchableOpacity onPress={() => updateDoc(doc(db, 'todos', item.id), { done: !item.done })}>
                  <Ionicons name={item.done ? "checkmark-circle" : "ellipse-outline"} size={26} color={item.done ? COLORS.success : COLORS.border} />
                </TouchableOpacity>
                <View style={{ flex: 1, marginHorizontal: 12 }}>
                  <Text style={[styles.taskText, item.done && styles.taskTextDone]}>{item.text}</Text>
                  {item.imageUrl ? <Image source={{ uri: item.imageUrl }} style={styles.taskImg} /> : null}
                </View>
                
                <TouchableOpacity onPress={() => setEditingTodo(item)} style={{marginRight: 15}}>
                  <Feather name="edit-3" size={18} color={COLORS.primary} />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => deleteDoc(doc(db, 'todos', item.id))}>
                  <Feather name="trash-2" size={18} color={COLORS.slate} />
                </TouchableOpacity>
              </Animated.View>
            )}
          />

          {/* INPUT BAR: Bagian ini yang bakal otomatis naik pas keyboard muncul */}
          <InputBar 
            onSave={saveTodo} 
            loading={loading} 
            image={image} 
            pickImage={pickImage} 
            setImage={setImage} 
            editingTodo={editingTodo} 
            onCancelEdit={() => setEditingTodo(null)} 
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.bg },
  headerWrapper: { paddingHorizontal: 20, paddingTop: Platform.OS === 'ios' ? 20 : 60 },
  topHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  greet: { fontSize: 14, color: COLORS.slate, fontWeight: '500' },
  name: { fontSize: 24, fontWeight: '900', color: COLORS.navy },
  logOutBtn: { width: 44, height: 44, backgroundColor: COLORS.white, borderRadius: 12, justifyContent: 'center', alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5 },
  progressCard: { borderRadius: 24, padding: 20, elevation: 8, shadowColor: COLORS.primary, shadowOpacity: 0.3, shadowRadius: 10 },
  progInfo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  progLabel: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  progSub: { color: COLORS.white, opacity: 0.8, fontSize: 13 },
  badge: { backgroundColor: 'rgba(255,255,255,0.2)', padding: 8, borderRadius: 12 },
  badgeText: { color: COLORS.white, fontWeight: '900' },
  track: { height: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 10, marginTop: 15 },
  fill: { height: '100%', backgroundColor: COLORS.white, borderRadius: 10 },
  filterRow: { flexDirection: 'row', marginTop: 25, marginBottom: 10, gap: 10 },
  tab: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 14, backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border },
  tabActive: { backgroundColor: COLORS.navy, borderColor: COLORS.navy },
  tabText: { fontSize: 13, fontWeight: '700', color: COLORS.slate },
  tabTextActive: { color: COLORS.white },
  listContent: { paddingBottom: 100 }, 
  taskCard: { flexDirection: 'row', backgroundColor: COLORS.white, marginHorizontal: 20, marginBottom: 12, padding: 16, borderRadius: 20, alignItems: 'flex-start', elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10 },
  taskText: { fontSize: 15, fontWeight: '600', color: COLORS.navy },
  taskTextDone: { textDecorationLine: 'line-through', color: COLORS.slate },
  taskImg: { width: '100%', height: 160, borderRadius: 15, marginTop: 10 },
  taskDone: { opacity: 0.6 },
  inputWrapper: { paddingHorizontal: 20, paddingBottom: Platform.OS === 'ios' ? 25 : 20, paddingTop: 10, backgroundColor: COLORS.bg },
  inputCard: { backgroundColor: COLORS.white, borderRadius: 24, padding: 8, elevation: 20, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 20, borderWidth: 1, borderColor: COLORS.border },
  inputRow: { flexDirection: 'row', alignItems: 'center' },
  iconBtn: { padding: 10 },
  textInput: { flex: 1, paddingHorizontal: 5, fontSize: 16, color: COLORS.navy, height: 45 },
  sendBtn: { backgroundColor: COLORS.primary, width: 45, height: 45, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  disabledBtn: { backgroundColor: COLORS.border },
  previewContainer: { flexDirection: 'row', padding: 10, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: COLORS.bg },
  miniImgPreview: { width: 50, height: 50, borderRadius: 10 },
  removeImgBtn: { marginLeft: -15, marginTop: -35, backgroundColor: 'white', borderRadius: 10 },
});