
import { useState, useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { COLORS } from '../theme';

export default function useDeviceState() {
  const [appState, setAppState] = useState(
    AppState.currentState || 'unknown'
  );

  const [network, setNetwork] = useState({
    isConnected: null,
    type: 'unknown',
    isInternetReachable: null,
  });

  const [background, setBackground] = useState(null);
  const [foreground, setForeground] = useState(null);
  const [events, setEvents] = useState([]);

  const previousAppState = useRef(AppState.currentState);
  const previousNetwork = useRef(null);
  const eventId = useRef(0);
  const wasBackground = useRef(false);

  useEffect(() => {
    let mounted = true;

    const getTime = (date) =>
      date.toLocaleTimeString('vi-VN', {
        hour12: false,
      });

    const addEvent = (title, color, icon, date = new Date()) => {
      if (!mounted) return;

      const event = {
        id: ++eventId.current,
        title,
        color,
        icon,
        time: getTime(date),
        date: date.toLocaleDateString('vi-VN'),
      };

      setEvents((oldEvents) =>
        [event, ...oldEvents].slice(0, 5)
      );
    };

    addEvent(
      'Khởi động ứng dụng',
      COLORS.primary,
      'rocket-outline'
    );

    // Theo dõi trạng thái hoạt động ứng dụng
    const appSubscription = AppState.addEventListener(
      'change',
      (nextState) => {
        if (!mounted) return;

        const oldState = previousAppState.current;
        const now = new Date();

        if (nextState === oldState) return;

        setAppState(nextState);

        if (nextState === 'background') {
          wasBackground.current = true;
          setBackground(getTime(now));

          addEvent(
            'Chuyển sang Background',
            COLORS.yellow,
            'arrow-down-circle-outline',
            now
          );
        }

        if (nextState === 'active') {
          if (wasBackground.current) {
            setForeground(getTime(now));

            addEvent(
              'Quay lại Foreground',
              COLORS.secondary,
              'arrow-up-circle-outline',
              now
            );

            wasBackground.current = false;
          }

          // Kiểm tra lại mạng khi mở ứng dụng
          NetInfo.refresh().catch(() => {});
        }

        if (nextState === 'inactive') {
          addEvent(
            'Ứng dụng tạm ngưng',
            COLORS.muted,
            'pause-circle-outline',
            now
          );
        }

        previousAppState.current = nextState;
      }
    );

    // Theo dõi trạng thái kết nối mạng
    const unsubscribeNetwork = NetInfo.addEventListener(
      (state) => {
        if (!mounted) return;

        const nextNetwork = {
          isConnected: state.isConnected,
          type: state.type,
          isInternetReachable: state.isInternetReachable,
        };

        setNetwork(nextNetwork);

        const previous = previousNetwork.current;

        const changed =
          previous === null ||
          previous.isConnected !== state.isConnected ||
          previous.type !== state.type;

        if (changed && state.isConnected !== null) {
          if (state.isConnected) {
            const typeNames = {
              wifi: 'Wi-Fi',
              cellular: 'Dữ liệu di động',
              ethernet: 'Ethernet',
              unknown: 'Mạng',
            };

            addEvent(
              'Kết nối ' + (typeNames[state.type] || state.type),
              COLORS.green,
              'wifi-outline'
            );
          } else {
            addEvent(
              'Mất kết nối mạng',
              COLORS.red,
              'cloud-offline-outline'
            );
          }
        }

        previousNetwork.current = nextNetwork;
      }
    );

    // Hủy toàn bộ listener khi Component unmount
    return () => {
      mounted = false;
      appSubscription.remove();
      unsubscribeNetwork();
    };
  }, []);

  return {
    appState,
    network,
    background,
    foreground,
    events,
  };
}
