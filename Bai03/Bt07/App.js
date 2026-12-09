
import React, { useEffect, useRef, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  AppState,
  Alert,
  Platform,
} from 'react-native';

import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

import Header from './components/Header';
import DistanceCard from './components/DistanceCard';
import LocationCard from './components/LocationCard';
import HistoryCard from './components/HistoryCard';
import BottomMenu from './components/BottomMenu';

import {
  calculateDistance,
  formatDate,
  formatDuration,
} from './utils/gps';

const STORAGE_KEY = '@pulse_track_history';

export default function App() {
  const [tab, setTab] = useState('gps');
  const [permission, setPermission] = useState(null);
  const [location, setLocation] = useState(null);
  const [tracking, setTracking] = useState(false);
  const [distance, setDistance] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [points, setPoints] = useState(0);
  const [history, setHistory] = useState([]);
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [appStatus, setAppStatus] = useState(AppState.currentState);

  const journeyRef = useRef(null);
  const previousRef = useRef(null);
  const appStateRef = useRef(AppState.currentState);
  const historyRef = useRef([]);
  const permissionBusy = useRef(false);
  const savingRef = useRef(false);

  function notify(title, text) {
    setMessage(`${title}: ${text}`);

    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') {
        window.alert(`${title}\n${text}`);
      }
    } else {
      Alert.alert(title, text);
    }
  }

  // Xin quyền truy cập vị trí
  async function requestPermission() {
    if (permissionBusy.current) return;

    permissionBusy.current = true;

    try {
      const result =
        await Location.requestForegroundPermissionsAsync();

      setPermission(result.granted);

      if (!result.granted) {
        notify(
          'Chưa cấp quyền',
          'Vui lòng cho phép truy cập vị trí trong cài đặt thiết bị.'
        );
        return;
      }

      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      setLocation(current);
      setMessage('GPS đã sẵn sàng.');
    } catch (error) {
      setMessage('Không thể lấy vị trí. Hãy kiểm tra GPS.');
    } finally {
      permissionBusy.current = false;
    }
  }

  // Đọc lịch sử khi mở ứng dụng
  async function loadHistory() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      const parsed = data ? JSON.parse(data) : [];

      if (!Array.isArray(parsed)) {
        throw new Error('Invalid history');
      }

      historyRef.current = parsed;
      setHistory(parsed);
      setReady(true);
    } catch (error) {
      setMessage('Không thể đọc lịch sử. Hãy mở lại ứng dụng.');
    }
  }

  useEffect(() => {
    loadHistory();
    requestPermission();

    // Theo dõi trạng thái foreground/background
    const subscription = AppState.addEventListener(
      'change',
      nextState => {
        appStateRef.current = nextState;
        setAppStatus(nextState);

        // Không nối quãng đường qua khoảng thời gian
        // ứng dụng nằm trong background.
        previousRef.current = null;
      }
    );

    return () => {
      subscription.remove();
    };
  }, []);

  // Theo dõi tọa độ GPS khi ứng dụng hoạt động
  useEffect(() => {
    if (!permission || appStatus !== 'active') return;

    let subscription = null;
    let cancelled = false;

    async function watchGPS() {
      try {
        const watcher = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            timeInterval: 1000,
            distanceInterval: 2,
          },
          position => {
            if (
              cancelled ||
              appStateRef.current !== 'active'
            ) return;

            setLocation(position);

            const journey = journeyRef.current;
            if (!journey || savingRef.current) return;

            const coords = position.coords;

            // Bỏ qua tọa độ có sai số quá lớn
            if (
              coords.accuracy == null ||
              coords.accuracy > 50
            ) {
              return;
            }

            const previous = previousRef.current;

            if (previous) {
              const segment = calculateDistance(
                previous,
                coords
              );

              // Bỏ qua dao động GPS nhỏ hơn 5 mét
              if (segment < 0.005) return;

              journey.distance += segment;
            }

            previousRef.current = {
              latitude: coords.latitude,
              longitude: coords.longitude,
            };

            journey.points += 1;

            setDistance(journey.distance);
            setPoints(journey.points);
          },
          error => {
            if (!cancelled) {
              setMessage('GPS gián đoạn: ' + String(error));
            }
          }
        );

        if (cancelled) {
          watcher.remove();
        } else {
          subscription = watcher;
        }
      } catch (error) {
        if (!cancelled) {
          setMessage('Không thể theo dõi GPS.');
        }
      }
    }

    watchGPS();

    return () => {
      cancelled = true;
      if (subscription) subscription.remove();
    };
  }, [permission, appStatus]);

  // Đồng hồ hành trình
  useEffect(() => {
    if (!tracking) return;

    const timer = setInterval(() => {
      if (journeyRef.current) {
        setSeconds(
          Math.floor(
            (Date.now() - journeyRef.current.startTime) / 1000
          )
        );
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [tracking]);

  // Bắt đầu hành trình
  function startJourney() {
    if (!permission) {
      notify(
        'GPS chưa được cấp quyền',
        'Hãy cấp quyền vị trí trước khi bắt đầu.'
      );
      return;
    }

    if (!ready || journeyRef.current || savingRef.current) {
      return;
    }

    if (!location) {
      notify('Đang tìm GPS', 'Chưa nhận được tọa độ hiện tại.');
      return;
    }

    journeyRef.current = {
      startTime: Date.now(),
      distance: 0,
      points: 0,
    };

    previousRef.current = null;

    setDistance(0);
    setSeconds(0);
    setPoints(0);
    setTracking(true);
    setMessage('Đang ghi nhận hành trình GPS.');
  }

  // Kết thúc và lưu hành trình
  async function stopJourney() {
    const journey = journeyRef.current;

    if (!journey || savingRef.current) return;

    savingRef.current = true;
    setSaving(true);

    const endTime = Date.now();

    const newJourney = {
      id: endTime.toString(),
      startTime: journey.startTime,
      endTime,
      distance: journey.distance,
      duration: Math.floor(
        (endTime - journey.startTime) / 1000
      ),
      points: journey.points,
    };

    const newHistory = [
      newJourney,
      ...historyRef.current,
    ];

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(newHistory)
      );

      historyRef.current = newHistory;
      setHistory(newHistory);

      journeyRef.current = null;
      previousRef.current = null;

      setTracking(false);
      setSeconds(newJourney.duration);

      notify(
        'Hoàn thành hành trình',
        `Quãng đường: ${newJourney.distance.toFixed(3)} km\n` +
        `Thời gian: ${formatDuration(newJourney.duration)}\n` +
        'Đã lưu lịch sử thành công!'
      );
    } catch (error) {
      previousRef.current = null;

      notify(
        'Lỗi lưu dữ liệu',
        'Hành trình chưa được lưu. Vui lòng thử kết thúc lại.'
      );
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  // Sao chép thông tin hành trình
  async function copyJourney(item) {
    const content =
      'PULSE TRACK - GPSApp\n' +
      `Bắt đầu: ${formatDate(item.startTime)}\n` +
      `Kết thúc: ${formatDate(item.endTime)}\n` +
      `Quãng đường: ${item.distance.toFixed(3)} km\n` +
      `Thời gian: ${formatDuration(item.duration)}\n` +
      `Số điểm GPS: ${item.points}`;

    try {
      const success = await Clipboard.setStringAsync(content);

      if (success === false) {
        throw new Error('Clipboard unavailable');
      }

      notify(
        'Sao chép thành công',
        'Thông tin hành trình đã được lưu vào Clipboard.'
      );
    } catch (error) {
      notify('Lỗi Clipboard', 'Không thể sao chép nội dung.');
    }
  }

  function renderHistory(items) {
    if (items.length === 0) {
      return (
        <View style={styles.empty}>
          <Ionicons
            name="footsteps-outline"
            size={45}
            color="#59634E"
          />
          <Text style={styles.emptyTitle}>
            Chưa có hành trình
          </Text>
          <Text style={styles.description}>
            Hành trình đã hoàn thành sẽ xuất hiện tại đây.
          </Text>
        </View>
      );
    }

    return items.map(item => (
      <HistoryCard
        key={item.id}
        item={item}
        onCopy={copyJourney}
      />
    ));
  }

  const totalDistance = history.reduce(
    (sum, item) => sum + item.distance,
    0
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#10120F"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Header granted={permission === true} />

        {tab === 'gps' && (
          <>
            <Text style={styles.kicker}>
              EVERY JOURNEY MATTERS
            </Text>

            <Text style={styles.hero}>
              Move your{'\n'}
              <Text style={styles.accent}>own way.</Text>
            </Text>

            <Text style={styles.description}>
              Nhật ký hành trình GPS cá nhân.
            </Text>

            {permission !== true && (
              <TouchableOpacity
                style={styles.permissionButton}
                onPress={requestPermission}
              >
                <Ionicons
                  name="location-outline"
                  size={23}
                  color="#D4FA52"
                />
                <Text style={styles.permissionText}>
                  Cấp quyền truy cập vị trí
                </Text>
              </TouchableOpacity>
            )}

            <DistanceCard
              distance={distance}
              seconds={seconds}
              tracking={tracking}
              points={points}
              active={appStatus === 'active'}
            />

            <TouchableOpacity
              disabled={saving || !ready}
              onPress={tracking ? stopJourney : startJourney}
              style={[
                styles.mainButton,
                tracking && styles.stopButton,
                (saving || !ready) && { opacity: 0.6 },
              ]}
            >
              <Ionicons
                name={tracking ? 'stop-circle' : 'play-circle'}
                size={27}
                color="#10120F"
              />

              <Text style={styles.buttonText}>
                {saving
                  ? 'ĐANG LƯU...'
                  : tracking
                    ? 'KẾT THÚC HÀNH TRÌNH'
                    : 'BẮT ĐẦU HÀNH TRÌNH'}
              </Text>
            </TouchableOpacity>

            {!!message && (
              <Text style={styles.message}>{message}</Text>
            )}

            <LocationCard location={location} />

            <View style={styles.stateCard}>
              <View style={[
                styles.stateDot,
                {
                  backgroundColor:
                    appStatus === 'active'
                      ? '#D4FA52'
                      : '#FFA85B',
                },
              ]} />

              <Text style={styles.stateText}>
                AppState: {appStatus}
              </Text>
            </View>

            <View style={styles.sectionRow}>
              <Text style={styles.heading}>
                Recent Activity
              </Text>

              <TouchableOpacity onPress={() => setTab('history')}>
                <Text style={styles.link}>Xem tất cả</Text>
              </TouchableOpacity>
            </View>

            {renderHistory(history.slice(0, 2))}
          </>
        )}

        {tab === 'history' && (
          <>
            <Text style={styles.kicker}>YOUR JOURNAL</Text>
            <Text style={styles.hero}>Activity{'\n'}History.</Text>

            <View style={styles.summary}>
              <Text style={styles.summaryLabel}>TỔNG QUÃNG ĐƯỜNG</Text>
              <Text style={styles.summaryValue}>
                {totalDistance.toFixed(3)} km
              </Text>
              <Text style={styles.description}>
                {history.length} hành trình đã lưu
              </Text>
            </View>

            {!!message && (
              <Text style={styles.message}>{message}</Text>
            )}

            {renderHistory(history)}
          </>
        )}

        {tab === 'profile' && (
          <>
            <Text style={styles.kicker}>PERSONAL SPACE</Text>
            <Text style={styles.hero}>My Profile.</Text>

            <View style={styles.profileCard}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={48} color="#10120F" />
              </View>

              <Text style={styles.profileName}>
                GPS Explorer
              </Text>
              <Text style={styles.description}>
                PULSE TRACK · Personal Edition
              </Text>
            </View>

            <View style={styles.summary}>
              <Text style={styles.summaryLabel}>HÀNH TRÌNH ĐÃ LƯU</Text>
              <Text style={styles.summaryValue}>{history.length}</Text>

              <Text style={styles.summaryLabel}>TỔNG QUÃNG ĐƯỜNG</Text>
              <Text style={styles.summaryValue}>
                {totalDistance.toFixed(3)} km
              </Text>
            </View>

            <View style={styles.about}>
              <Text style={styles.heading}>About GPSApp</Text>
              <Text style={styles.description}>
                Bài 3 - Sử dụng các API{'\n'}
                Bài tập 07 - Nhật ký hành trình GPS{'\n'}
                React Native & Expo{'\n'}
                Phiên bản 1.0.0
              </Text>
            </View>
          </>
        )}

        <Text style={styles.footer}>
          PULSE TRACK © 2026 · PERSONAL PROJECT
        </Text>
      </ScrollView>

      <BottomMenu tab={tab} onChange={setTab} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#10120F',
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,
  },
  content: {
    padding: 20,
    paddingBottom: 25,
  },
  kicker: {
    color: '#D4FA52',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 3,
    marginBottom: 10,
  },
  hero: {
    color: '#FFFFFF',
    fontSize: 42,
    lineHeight: 46,
    fontWeight: '900',
    letterSpacing: -2,
  },
  accent: {
    color: '#D4FA52',
  },
  description: {
    color: '#92998A',
    fontSize: 13,
    lineHeight: 22,
    marginTop: 7,
    marginBottom: 17,
  },
  permissionButton: {
    backgroundColor: '#29351E',
    padding: 17,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },
  permissionText: {
    color: '#D4FA52',
    flex: 1,
    fontWeight: 'bold',
  },
  mainButton: {
    backgroundColor: '#D4FA52',
    paddingVertical: 18,
    borderRadius: 35,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 20,
  },
  stopButton: {
    backgroundColor: '#FF8173',
  },
  buttonText: {
    color: '#10120F',
    fontSize: 14,
    fontWeight: '900',
  },
  message: {
    color: '#D4FA52',
    fontSize: 12,
    lineHeight: 19,
    marginBottom: 18,
  },
  stateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    backgroundColor: '#1D211B',
    padding: 13,
    borderRadius: 13,
    marginBottom: 23,
  },
  stateDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  stateText: {
    color: '#92998A',
    fontSize: 12,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  link: {
    color: '#D4FA52',
    fontSize: 12,
  },
  empty: {
    backgroundColor: '#1D211B',
    padding: 25,
    borderRadius: 23,
    alignItems: 'center',
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 15,
  },
  summary: {
    backgroundColor: '#1D211B',
    borderRadius: 25,
    padding: 23,
    marginVertical: 20,
    borderWidth: 1,
    borderColor: '#30372A',
  },
  summaryLabel: {
    color: '#92998A',
    fontSize: 11,
    letterSpacing: 2,
  },
  summaryValue: {
    color: '#D4FA52',
    fontSize: 35,
    fontWeight: '900',
    marginVertical: 10,
  },
  profileCard: {
    alignItems: 'center',
    backgroundColor: '#1D211B',
    borderRadius: 25,
    padding: 25,
    marginTop: 25,
  },
  avatar: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: '#D4FA52',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 17,
  },
  profileName: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '900',
  },
  about: {
    backgroundColor: '#1D211B',
    padding: 20,
    borderRadius: 20,
  },
  footer: {
    color: '#62695B',
    fontSize: 9,
    letterSpacing: 2,
    textAlign: 'center',
    marginTop: 25,
  },
});
