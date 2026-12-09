import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';

import Header from './components/Header';
import NoteCard from './components/NoteCard';
import CategoryCard from './components/CategoryCard';
import BottomNav from './components/BottomNav';

import EditorScreen from './screens/EditorScreen';
import BackupScreen from './screens/BackupScreen';

import {
  COLORS,
  CATEGORIES,
} from './theme';

import {
  loadNotes,
  saveNotes,
  backupNotes,
  restoreNotes,
  getBackupInfo,
} from './utils/storage';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [tab, setTab] = useState('home');

  const [editor, setEditor] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [backupInfo, setBackupInfo] = useState(null);
  const [loadError, setLoadError] = useState('');

  const operationLock = useRef(false);

  useEffect(() => {
    initialize();
  }, []);

  async function initialize() {
    setLoading(true);
    setLoadError('');

    try {
      const data = await loadNotes();
      setNotes(data);
    } catch (error) {
      setLoadError(error.message);
    }

    try {
      const info = await getBackupInfo();
      setBackupInfo(info);
    } catch (error) {
      Alert.alert(
        'Lỗi bản sao lưu',
        error.message
      );
    }

    setLoading(false);
  }

  async function runOperation(action) {
    if (operationLock.current) return;

    operationLock.current = true;
    setBusy(true);

    try {
      await action();
    } catch (error) {
      Alert.alert('Thông báo lỗi', error.message);
    } finally {
      operationLock.current = false;
      setBusy(false);
    }
  }

  async function updateNotes(data) {
    await saveNotes(data);
    setNotes(data);
    setLoadError('');
  }

  function addNote() {
    if (loadError) {
      Alert.alert(
        'Dữ liệu chưa sẵn sàng',
        'Hãy khôi phục hoặc đặt lại dữ liệu trước.'
      );
      return;
    }

    setEditingNote(null);
    setEditor(true);
  }

  function editNote(note) {
    setEditingNote(note);
    setEditor(true);
  }

  function handleSave(note) {
    runOperation(async () => {
      const exists = notes.some(
        (item) => item.id === note.id
      );

      const newNotes = exists
        ? notes.map((item) =>
            item.id === note.id ? note : item
          )
        : [note, ...notes];

      await updateNotes(newNotes);

      setEditor(false);
      setEditingNote(null);

      Alert.alert(
        'Thành công',
        exists
          ? 'Đã cập nhật ghi chú.'
          : 'Đã thêm ghi chú mới.'
      );
    });
  }

  function handleDelete(note) {
    Alert.alert(
      'Xóa ghi chú',
      `Bạn có muốn xóa "${note.title}" không?`,
      [
        {
          text: 'Hủy',
          style: 'cancel',
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () =>
            runOperation(async () => {
              const data = notes.filter(
                (item) => item.id !== note.id
              );

              await updateNotes(data);

              Alert.alert(
                'Thành công',
                'Đã xóa ghi chú.'
              );
            }),
        },
      ]
    );
  }

  function handleBackup() {
    if (loadError) {
      Alert.alert(
        'Không thể sao lưu',
        'Dữ liệu hiện tại không hợp lệ.'
      );
      return;
    }

    if (notes.length === 0) {
      Alert.alert(
        'Chưa có ghi chú',
        'Hãy tạo ghi chú trước khi sao lưu.'
      );
      return;
    }

    Alert.alert(
      'Tạo bản sao lưu',
      'Bản sao lưu mới sẽ thay thế bản sao lưu cũ.',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Sao lưu',
          onPress: () =>
            runOperation(async () => {
              await backupNotes(notes);

              const info = await getBackupInfo();
              setBackupInfo(info);

              Alert.alert(
                'Sao lưu thành công',
                `Đã lưu ${notes.length} ghi chú vào backup.json.`
              );
            }),
        },
      ]
    );
  }

  function handleRestore() {
    Alert.alert(
      'Khôi phục dữ liệu',
      'Dữ liệu hiện tại sẽ được thay thế bằng bản sao lưu.',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Khôi phục',
          onPress: () =>
            runOperation(async () => {
              const data = await restoreNotes();

              setNotes(data);
              setLoadError('');
              setSearch('');
              setCategory('Tất cả');

              Alert.alert(
                'Khôi phục thành công',
                `Đã khôi phục ${data.length} ghi chú.`
              );
            }),
        },
      ]
    );
  }

  function handleClear() {
    Alert.alert(
      'Xóa toàn bộ dữ liệu',
      'Tất cả ghi chú hiện tại sẽ bị xóa. Bản sao lưu vẫn được giữ nguyên.',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa toàn bộ',
          style: 'destructive',
          onPress: () =>
            runOperation(async () => {
              await updateNotes([]);

              Alert.alert(
                'Đã xóa dữ liệu',
                'Danh sách ghi chú hiện có 0 mục.'
              );
            }),
        },
      ]
    );
  }

  function changeTab(nextTab) {
    setTab(nextTab);
    setSearch('');
    setCategory('Tất cả');
  }

  const categoryCount = (name) =>
    notes.filter(
      (note) => note.category === name
    ).length;

  const filteredNotes = notes
    .filter((note) => {
      const keyword = search.trim().toLowerCase();

      const matchSearch =
        note.title.toLowerCase().includes(keyword) ||
        note.content.toLowerCase().includes(keyword) ||
        note.id.toLowerCase().includes(keyword) ||
        note.category.toLowerCase().includes(keyword);

      const matchCategory =
        category === 'Tất cả' ||
        note.category === category;

      return matchSearch && matchCategory;
    })
    .sort(
      (a, b) =>
        new Date(b.updatedAt) -
        new Date(a.updatedAt)
    );

  const renderCollections = () => (
    <View style={styles.categoryGrid}>
      {CATEGORIES.map((item) => (
        <CategoryCard
          key={item.name}
          item={item}
          count={categoryCount(item.name)}
          selected={category === item.name}
          onPress={() => {
            setCategory(item.name);
            setTab('notes');
          }}
        />
      ))}
    </View>
  );

  const renderDashboard = () => (
    <>
      <View style={styles.hero}>
        <Text style={styles.heroCaption}>
          01 / YOUR WORKSPACE
        </Text>

        <Text style={styles.heroTitle}>
          Think. Write.{'\n'}Create.
        </Text>

        <Text style={styles.heroDescription}>
          Không gian dành cho những ý tưởng riêng.
        </Text>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>
              {String(notes.length).padStart(2, '0')}
            </Text>

            <Text style={styles.statLabel}>
              Ghi chú
            </Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statNumber}>
              04
            </Text>

            <Text style={styles.statLabel}>
              Danh mục
            </Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statNumber}>
              {backupInfo ? '01' : '00'}
            </Text>

            <Text style={styles.statLabel}>
              Bản sao lưu
            </Text>
          </View>
        </View>
      </View>
    </>
  );

  const renderListHeader = () => (
    <View>
      {tab === 'home' && renderDashboard()}

      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>⌕</Text>

        <TextInput
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
          placeholder="Tìm kiếm trong Notebook..."
          placeholderTextColor={COLORS.muted}
        />

        {!!search && (
          <TouchableOpacity
            onPress={() => setSearch('')}
          >
            <Text style={styles.clearSearch}>×</Text>
          </TouchableOpacity>
        )}
      </View>

      {tab === 'home' && (
        <>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Collections
            </Text>

            <Text style={styles.sectionCaption}>
              04 FOLDERS
            </Text>
          </View>

          {renderCollections()}
        </>
      )}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
      >
        {[
          'Tất cả',
          ...CATEGORIES.map((item) => item.name),
        ].map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.filter,
              category === item &&
                styles.activeFilter,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                category === item &&
                  styles.activeFilterText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          {tab === 'home'
            ? 'Recent notes'
            : 'All notes'}
        </Text>

        <Text style={styles.sectionCaption}>
          {filteredNotes.length} ITEMS
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator
            color={COLORS.primary}
            size="large"
          />

          <Text style={styles.emptyText}>
            Đang đọc notes.json...
          </Text>
        </View>
      ) : editor ? (
        <EditorScreen
          note={editingNote}
          busy={busy}
          onSave={handleSave}
          onCancel={() => setEditor(false)}
        />
      ) : (
        <>
          <Header />

          {!!loadError && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>
                Không thể đọc notes.json: {loadError}
              </Text>

              <TouchableOpacity
                onPress={() => setTab('backup')}
              >
                <Text style={styles.errorLink}>
                  Mở trung tâm khôi phục dữ liệu
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {tab === 'backup' ? (
            <BackupScreen
              count={notes.length}
              backupInfo={backupInfo}
              busy={busy}
              onBackup={handleBackup}
              onRestore={handleRestore}
              onClear={handleClear}
            />
          ) : tab === 'folders' ? (
            <ScrollView
              contentContainerStyle={styles.list}
            >
              <Text style={styles.pageTitle}>
                Collections.
              </Text>

              <Text style={styles.heroDescription}>
                Tổ chức ghi chú theo danh mục.
              </Text>

              <View style={{ height: 24 }} />

              {renderCollections()}
            </ScrollView>
          ) : (
            <FlatList
              data={filteredNotes}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.list}
              ListHeaderComponent={renderListHeader()}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <NoteCard
                  note={item}
                  onEdit={() => editNote(item)}
                  onDelete={() => handleDelete(item)}
                />
              )}
              ListEmptyComponent={
                <View style={styles.empty}>
                  <Text style={styles.emptyIcon}>
                    ▤
                  </Text>

                  <Text style={styles.emptyTitle}>
                    Không có ghi chú
                  </Text>

                  <Text style={styles.emptyText}>
                    {search
                      ? 'Không tìm thấy kết quả phù hợp.'
                      : 'Hãy bắt đầu với một ý tưởng mới.'}
                  </Text>
                </View>
              }
            />
          )}

          {(tab === 'home' ||
            tab === 'notes') && (
            <TouchableOpacity
              style={styles.fab}
              activeOpacity={0.85}
              onPress={addNote}
              disabled={busy}
            >
              <Text style={styles.fabText}>
                ＋ New note
              </Text>
            </TouchableOpacity>
          )}

          <BottomNav
            active={tab}
            onChange={changeTab}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,
  },

  list: {
    paddingHorizontal: 20,
    paddingBottom: 95,
  },

  hero: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 22,
    marginBottom: 20,
  },

  heroCaption: {
    color: COLORS.primary,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '600',
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: 37,
    fontWeight: '900',
    letterSpacing: -1.5,
    lineHeight: 42,
    marginTop: 18,
  },

  heroDescription: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 10,
  },

  stats: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: COLORS.border,
    marginTop: 23,
    paddingTop: 18,
  },

  stat: {
    flex: 1,
  },

  statNumber: {
    color: COLORS.primary,
    fontSize: 27,
    fontWeight: '800',
  },

  statLabel: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 4,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
    marginBottom: 20,
    minHeight: 52,
  },

  searchIcon: {
    color: COLORS.primary,
    fontSize: 26,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    color: COLORS.white,
    fontSize: 13,
    paddingVertical: 12,
  },

  clearSearch: {
    color: COLORS.muted,
    fontSize: 24,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
    marginTop: 5,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: -0.5,
  },

  sectionCaption: {
    color: COLORS.muted,
    fontSize: 10,
    letterSpacing: 1,
  },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  filters: {
    paddingBottom: 20,
  },

  filter: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginRight: 8,
  },

  filterText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '600',
  },

  activeFilter: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  activeFilterText: {
    color: COLORS.background,
  },

  empty: {
    alignItems: 'center',
    padding: 35,
  },

  emptyIcon: {
    fontSize: 45,
    color: COLORS.primary,
  },

  emptyTitle: {
    fontSize: 18,
    color: COLORS.white,
    fontWeight: '700',
    marginTop: 15,
  },

  emptyText: {
    color: COLORS.muted,
    textAlign: 'center',
    fontSize: 13,
    marginTop: 12,
  },

  fab: {
    position: 'absolute',
    right: 20,
    bottom: 85,
    backgroundColor: COLORS.primary,
    borderRadius: 15,
    paddingVertical: 16,
    paddingHorizontal: 22,
    elevation: 6,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },

  fabText: {
    color: COLORS.background,
    fontWeight: '800',
    fontSize: 15,
  },

  pageTitle: {
    color: COLORS.white,
    fontSize: 32,
    fontWeight: '900',
    marginTop: 12,
  },

  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  errorBox: {
    backgroundColor: '#301C28',
    marginHorizontal: 20,
    marginBottom: 10,
    padding: 15,
    borderRadius: 12,
  },

  errorText: {
    color: COLORS.danger,
    fontSize: 13,
  },

  errorLink: {
    color: COLORS.primary,
    marginTop: 10,
    fontWeight: '700',
  },
});