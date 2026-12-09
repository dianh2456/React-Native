import React, {
  useState,
  useEffect,
  useRef
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  AppState,
  Keyboard,
  Alert,
  Platform,
  ActivityIndicator
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import Header from './components/Header';
import NoteCard from './components/NoteCard';
import NoteEditor from './components/NoteEditor';
import CategoryFilter from './components/CategoryFilter';

import {
  loadData,
  saveData
} from './utils/storage';

const getTime = () =>
  new Date().toLocaleString('vi-VN');

const emptyDraft = () => ({
  id: null,
  title: '',
  content: '',
  category: 'Học tập'
});

const initialNotes = [
  {
    id: '1',
    title: 'STUDY SESSION',
    content: 'Ôn tập React Native, AsyncStorage và AppState.',
    category: 'Học tập',
    important: true,
    updatedAt: getTime()
  },
  {
    id: '2',
    title: 'MY STREET IDEAS',
    content: 'Lưu lại những ý tưởng sáng tạo mỗi ngày.',
    category: 'Cá nhân',
    important: false,
    updatedAt: getTime()
  },
  {
    id: '3',
    title: 'PROJECT 06',
    content: 'Hoàn thành bài tập OfflineNoteApp.',
    category: 'Công việc',
    important: false,
    updatedAt: getTime()
  }
];

export default function App() {

  const [data, setData] = useState({
    notes: initialNotes,
    draft: null
  });

  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [notice, setNotice] = useState('');
  const [appStatus, setAppStatus] = useState('active');

  const dataRef = useRef(data);
  const readyRef = useRef(false);
  const appStateRef = useRef(AppState.currentState);

  const { notes, draft } = data;

  // Cập nhật state và lưu dữ liệu ngay lập tức.
  const commit = nextData => {

    dataRef.current = nextData;
    setData(nextData);

    if (readyRef.current) {
      saveData(nextData).catch(() => {
        setNotice('Không thể lưu dữ liệu.');
      });
    }

  };

  // Khôi phục ghi chú và bản nháp.
  useEffect(() => {

    let mounted = true;

    async function initialize() {
      try {

        const saved = await loadData();

        if (!mounted) return;

        if (saved) {
          dataRef.current = saved;
          setData(saved);

          if (saved.draft) {
            setNotice('Đã khôi phục bản nháp trước đó.');
          }
        } else {
          await saveData(dataRef.current);
        }

      } catch {
        if (mounted) {
          setNotice('Không thể đọc dữ liệu đã lưu.');
        }
      } finally {
        if (mounted) {
          readyRef.current = true;
          setReady(true);
        }
      }
    }

    initialize();

    return () => {
      mounted = false;
    };

  }, []);

  // Theo dõi trạng thái ứng dụng.
  useEffect(() => {

    const subscription = AppState.addEventListener(
      'change',
      nextState => {

        const previousState = appStateRef.current;

        appStateRef.current = nextState;
        setAppStatus(nextState);

        if (
          nextState === 'background' ||
          nextState === 'inactive'
        ) {

          Keyboard.dismiss();

          if (readyRef.current) {
            saveData(dataRef.current).catch(() => {
              setNotice('Lỗi lưu bản nháp.');
            });
          }

        }

        if (
          nextState === 'active' &&
          previousState !== 'active' &&
          dataRef.current.draft
        ) {
          setNotice('Bản nháp vẫn được bảo toàn.');
        }

      }
    );

    return () => {
      subscription.remove();
    };

  }, []);

  const notify = message => {
    setNotice(message);
  };

  const createNote = () => {

    if (dataRef.current.draft) {
      notify('Bạn đang có một bản nháp.');
      return;
    }

    commit({
      ...dataRef.current,
      draft: emptyDraft()
    });

    setNotice('Đang tạo ghi chú mới.');

  };

  const editNote = note => {

    if (dataRef.current.draft) {
      notify('Hãy lưu hoặc hủy bản nháp hiện tại trước.');
      return;
    }

    commit({
      ...dataRef.current,
      draft: { ...note }
    });

    notify('Đang chỉnh sửa ghi chú.');

  };

  const changeDraft = value => {
    commit({
      ...dataRef.current,
      draft: value
    });
  };

  const saveNote = () => {

    const current = dataRef.current;
    const editing = current.draft;

    if (!editing) return;

    if (
      !editing.title.trim() ||
      !editing.content.trim()
    ) {

      const message = 'Vui lòng nhập tiêu đề và nội dung.';

      notify(message);

      if (Platform.OS !== 'web') {
        Alert.alert('Thiếu thông tin', message);
      }

      return;
    }

    const newNote = {
      ...editing,
      id: editing.id || Date.now().toString(),
      title: editing.title.trim(),
      content: editing.content.trim(),
      important: editing.important || false,
      updatedAt: getTime()
    };

    const nextNotes = editing.id
      ? current.notes.map(item =>
          item.id === editing.id ? newNote : item
        )
      : [newNote, ...current.notes];

    commit({
      notes: nextNotes,
      draft: null
    });

    Keyboard.dismiss();

    setCategory('Tất cả');
    setQuery('');

    notify(
      editing.id
        ? 'Đã cập nhật ghi chú.'
        : 'Đã thêm ghi chú mới.'
    );

  };

  const cancelDraft = () => {

    commit({
      ...dataRef.current,
      draft: null
    });

    Keyboard.dismiss();

    notify('Đã hủy bản nháp.');

  };

  const deleteNote = id => {

    const performDelete = () => {

      const current = dataRef.current;

      commit({
        notes: current.notes.filter(
          item => item.id !== id
        ),

        draft: current.draft?.id === id
          ? null
          : current.draft
      });

      notify('Đã xóa ghi chú.');

    };

    if (Platform.OS === 'web') {

      if (window.confirm('Bạn có chắc muốn xóa ghi chú này?')) {
        performDelete();
      }

      return;

    }

    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc muốn xóa ghi chú này?',
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel'
        },
        {
          text: 'Đồng ý',
          style: 'destructive',
          onPress: performDelete
        }
      ]
    );

  };

  const toggleImportant = (id, forceValue) => {

    const current = dataRef.current;

    const target = current.notes.find(
      item => item.id === id
    );

    if (!target) return;

    const important =
      typeof forceValue === 'boolean'
        ? forceValue
        : !target.important;

    commit({
      notes: current.notes.map(item =>
        item.id === id
          ? {
              ...item,
              important
            }
          : item
      ),

      draft: current.draft?.id === id
        ? {
            ...current.draft,
            important
          }
        : current.draft
    });

    notify(
      important
        ? 'Đã đánh dấu ghi chú quan trọng.'
        : 'Đã bỏ đánh dấu quan trọng.'
    );

  };

  const copyNote = async note => {

    try {

      const success = await Clipboard.setStringAsync(
        note.content
      );

      if (success === false) {
        throw new Error('Clipboard error');
      }

      Keyboard.dismiss();

      notify('Đã sao chép nội dung ghi chú.');

    } catch {

      notify('Không thể sao chép nội dung.');

    }

  };

  const filteredNotes = notes.filter(note => {

    const text = query.trim().toLowerCase();

    const matchSearch =
      note.title.toLowerCase().includes(text) ||
      note.content.toLowerCase().includes(text);

    const matchCategory =
      category === 'Tất cả' ||
      (
        category === 'Quan trọng'
          ? note.important
          : note.category === category
      );

    return matchSearch && matchCategory;

  });

  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="#b7a3ce"
        />
        <Text style={styles.loadingText}>
          LOADING GRAFFITI SYSTEM...
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>

      <StatusBar
        barStyle="light-content"
        backgroundColor="#111113"
      />

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        <Header notes={notes} />

        <View style={styles.statusBar}>
          <Text style={styles.status}>
            ● OFFLINE STORAGE
          </Text>

          <Text style={styles.state}>
            {appStatus.toUpperCase()}
          </Text>
        </View>

        {!!notice && (
          <View style={styles.notice}>
            <Text style={styles.noticeText}>
              {notice}
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.create}
          onPress={createNote}
        >
          <Text style={styles.createText}>
            ＋ CREATE YOUR NOTE!
          </Text>
        </TouchableOpacity>

        {draft && (
          <NoteEditor
            draft={draft}
            onChange={changeDraft}
            onSave={saveNote}
            onCancel={cancelDraft}
            onNotice={notify}
          />
        )}

        <TextInput
          style={styles.search}
          placeholder="⌕ Tìm kiếm ghi chú..."
          placeholderTextColor="#89898e"
          value={query}
          onChangeText={setQuery}
        />

        <CategoryFilter
          selected={category}
          onChange={setCategory}
        />

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            // YOUR WALL
          </Text>

          <Text style={styles.count}>
            {filteredNotes.length} GHI CHÚ
          </Text>

        </View>

        <Text style={styles.guide}>
          ← Vuốt trái để xóa • Vuốt phải để đánh dấu ★
        </Text>

        {filteredNotes.length === 0 ? (

          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>
              NOTHING HERE!
            </Text>
            <Text style={styles.emptyText}>
              Không tìm thấy ghi chú phù hợp.
            </Text>
          </View>

        ) : (

          filteredNotes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={editNote}
              onDelete={deleteNote}
              onCopy={copyNote}
              onImportant={toggleImportant}
            />
          ))

        )}

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>
            GRAFFITI NOTES ©
          </Text>

          <Text style={styles.footerText}>
            STREET CULTURE / EXPRESS YOURSELF
          </Text>

          <Text style={styles.footerText}>
            Nguyễn Lê Duy Anh • React Native
          </Text>
        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safe: {
    flex: 1,
    backgroundColor: '#111113',
    paddingTop: Platform.OS === 'android'
      ? StatusBar.currentHeight
      : 0
  },

  container: {
    padding: 17,
    paddingBottom: 35,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center'
  },

  loading: {
    flex: 1,
    backgroundColor: '#111113',
    justifyContent: 'center',
    alignItems: 'center'
  },

  loadingText: {
    color: '#b7a3ce',
    marginTop: 17,
    fontWeight: '800'
  },

  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 13
  },

  status: {
    color: '#a3b18a',
    fontWeight: '700',
    fontSize: 11
  },

  state: {
    color: '#a0a0a5',
    fontSize: 11,
    fontWeight: '700'
  },

  notice: {
    backgroundColor: '#293127',
    borderLeftWidth: 3,
    borderLeftColor: '#a3b18a',
    padding: 13,
    marginBottom: 14,
    borderRadius: 4
  },

  noticeText: {
    color: '#b4c39b',
    fontSize: 13
  },

  create: {
    backgroundColor: '#69527d',
    borderWidth: 1,
    borderColor: '#9279aa',
    padding: 17,
    alignItems: 'center',
    borderRadius: 5,
    marginBottom: 16
  },

  createText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '900',
    fontStyle: 'italic'
  },

  search: {
    backgroundColor: '#222225',
    borderWidth: 1,
    borderColor: '#39393c',
    borderRadius: 5,
    padding: 15,
    color: '#ffffff',
    fontSize: 14
  },

  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  sectionTitle: {
    color: '#b7a3ce',
    fontSize: 19,
    fontWeight: '900',
    fontStyle: 'italic'
  },

  count: {
    color: '#929298',
    fontSize: 11,
    fontWeight: '700'
  },

  guide: {
    fontSize: 10,
    color: '#a0a0a5',
    marginTop: 8,
    marginBottom: 14
  },

  empty: {
    padding: 30,
    alignItems: 'center',
    backgroundColor: '#222225',
    borderRadius: 5
  },

  emptyTitle: {
    color: '#b7a3ce',
    fontSize: 21,
    fontWeight: '900',
    fontStyle: 'italic'
  },

  emptyText: {
    color: '#a0a0a5',
    marginTop: 8
  },

  footer: {
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#39393c'
  },

  footerTitle: {
    color: '#b7a3ce',
    fontWeight: '900',
    fontStyle: 'italic',
    fontSize: 15
  },

  footerText: {
    color: '#85858a',
    fontSize: 10,
    marginTop: 7
  }

});