
import React, { useRef } from 'react';
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function Flashcard({ word }) {
  const animation = useRef(new Animated.Value(0)).current;
  const flipped = useRef(false);

  const flipCard = () => {
    flipped.current = !flipped.current;

    Animated.timing(animation, {
      toValue: flipped.current ? 1 : 0,
      duration: 450,
      useNativeDriver: true,
    }).start();
  };

  const frontRotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backRotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  const frontOpacity = animation.interpolate({
    inputRange: [0, 0.49, 0.5, 1],
    outputRange: [1, 1, 0, 0],
  });

  const backOpacity = animation.interpolate({
    inputRange: [0, 0.49, 0.5, 1],
    outputRange: [0, 0, 1, 1],
  });

  return (
    <TouchableOpacity activeOpacity={1} onPress={flipCard}>
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.card,
            {
              opacity: frontOpacity,
              transform: [
                { perspective: 1000 },
                { rotateY: frontRotate },
              ],
            },
          ]}>
          <Text style={styles.language}>ENGLISH</Text>
          <Text style={styles.icon}>{word.icon}</Text>
          <Text style={styles.word}>{word.en}</Text>
          <Text style={styles.hint}>Chạm để xem nghĩa</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.card,
            styles.back,
            {
              opacity: backOpacity,
              transform: [
                { perspective: 1000 },
                { rotateY: backRotate },
              ],
            },
          ]}>
          <Text style={styles.language}>TIẾNG VIỆT</Text>
          <Text style={styles.icon}>{word.icon}</Text>
          <Text style={styles.word}>{word.vi}</Text>
          <Text style={styles.hint}>Chạm để lật lại</Text>
        </Animated.View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 280,
    marginVertical: 20,
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#1E293B',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backfaceVisibility: 'hidden',
    borderWidth: 2,
    borderColor: '#38BDF8',
    padding: 15,
  },
  back: {
    backgroundColor: '#164E63',
    borderColor: '#67E8F9',
  },
  language: {
    color: '#67E8F9',
    fontWeight: 'bold',
    letterSpacing: 3,
  },
  icon: { fontSize: 65, marginVertical: 14 },
  word: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  hint: { color: '#CBD5E1', marginTop: 20 },
});
