
import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ResultSummary({
  total,
  remembered,
  review,
  onRestart,
  onHome,
  onReviewAgain,
}) {
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      tension: 70,
      useNativeDriver: true,
    });

    animation.start();
    return () => animation.stop();
  }, [scale]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={{ transform: [{ scale }] }}>
        <Text style={styles.trophy}>🏆</Text>
      </Animated.View>

      <Text style={styles.title}>HOÀN THÀNH!</Text>
      <Text style={styles.subtitle}>
        Bạn đã học hết bộ từ vựng.
      </Text>

      <View style={styles.result}>
        <Text style={styles.total}>
          Tổng số thẻ: {total}
        </Text>

        <Text style={styles.green}>
          ✓ Đã nhớ: {remembered} từ
        </Text>

        <Text style={styles.orange}>
          ↻ Cần ôn tập: {review} từ
        </Text>
      </View>

      {review > 0 && (
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#B45309' }]}
          onPress={onReviewAgain}>
          <Text style={styles.buttonText}>
            Ôn tập từ chưa nhớ
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={onRestart}>
        <Text style={styles.buttonText}>Học lại bộ từ</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#334155' }]}
        onPress={onHome}>
        <Text style={styles.buttonText}>Về trang chủ</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 25,
  },
  trophy: { fontSize: 85, textAlign: 'center' },
  title: {
    color: '#FACC15',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 20,
  },
  subtitle: {
    color: '#CBD5E1',
    marginTop: 10,
    textAlign: 'center',
  },
  result: {
    backgroundColor: '#1E293B',
    width: '100%',
    padding: 22,
    borderRadius: 18,
    marginVertical: 25,
    gap: 15,
  },
  total: { color: 'white', fontSize: 18 },
  green: { color: '#4ADE80', fontSize: 18 },
  orange: { color: '#FBBF24', fontSize: 18 },
  button: {
    backgroundColor: '#0369A1',
    width: '100%',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
