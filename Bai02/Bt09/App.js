
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  Platform,
} from 'react-native';

import { decks } from './data';
import DeckCard from './components/DeckCard';
import Flashcard from './components/Flashcard';
import ProgressBar from './components/ProgressBar';
import StudyControls from './components/StudyControls';
import ResultSummary from './components/ResultSummary';

export default function App() {
  const [deck, setDeck] = useState(null);
  const [words, setWords] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const startStudy = (selectedDeck, selectedWords) => {
    setDeck(selectedDeck);
    setWords(selectedWords || selectedDeck.words);
    setIndex(0);
    setAnswers({});
    setFinished(false);
  };

  const markWord = (status) => {
    setAnswers((previous) => ({
      ...previous,
      [index]: status,
    }));
  };

  const nextWord = () => {
    if (index < words.length - 1) {
      setIndex(index + 1);
    } else {
      setFinished(true);
    }
  };

  const previousWord = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  const remembered = words.filter(
    (_, i) => answers[i] === 'remembered'
  ).length;

  const reviewWords = words.filter(
    (_, i) => answers[i] !== 'remembered'
  );

  const goHome = () => {
    setDeck(null);
    setWords([]);
    setIndex(0);
    setAnswers({});
    setFinished(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#0F172A"
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.logo}>
            📚 ENGLISH EVERY DAY
          </Text>
          <Text style={styles.headerSub}>
            FLASHCARD APP
          </Text>
        </View>

        {!deck ? (
          <View>
            <Text style={styles.title}>Học từ vựng</Text>

            <Text style={styles.subtitle}>
              Học tiếng Anh mỗi ngày bằng thẻ ghi nhớ.
            </Text>

            <View style={styles.banner}>
              <Text style={styles.bannerTitle}>
                🎯 Mục tiêu học tập
              </Text>
              <Text style={styles.bannerText}>
                3 chủ đề • 30 từ vựng
              </Text>
              <Text style={styles.bannerText}>
                Chạm thẻ – Ghi nhớ – Ôn tập
              </Text>
            </View>

            <Text style={styles.sectionTitle}>
              Chọn bộ từ vựng
            </Text>

            {decks.map((item) => (
              <DeckCard
                key={item.id}
                deck={item}
                onPress={() => startStudy(item)}
              />
            ))}
          </View>
        ) : finished ? (
          <ResultSummary
            total={words.length}
            remembered={remembered}
            review={reviewWords.length}
            onRestart={() => startStudy(deck)}
            onHome={goHome}
            onReviewAgain={() =>
              startStudy(deck, reviewWords)
            }
          />
        ) : (
          <View>
            <TouchableOpacity onPress={goHome}>
              <Text style={styles.homeButton}>
                ← Danh sách bộ từ
              </Text>
            </TouchableOpacity>

            <Text style={styles.title}>
              {deck.icon} {deck.name}
            </Text>

            <Text style={styles.subtitle}>
              {deck.description}
            </Text>

            <ProgressBar
              current={index + 1}
              total={words.length}
            />

            <Flashcard
              key={`${deck.id}-${index}`}
              word={words[index]}
            />

            <Text style={styles.status}>
              {answers[index] === 'remembered'
                ? '✓ Bạn đã nhớ từ này'
                : answers[index] === 'review'
                ? '↻ Từ này cần ôn tập'
                : 'Bạn đã nhớ từ này chưa?'}
            </Text>

            <StudyControls
              onPrevious={previousWord}
              onNext={nextWord}
              onRemember={() => markWord('remembered')}
              onReview={() => markWord('review')}
              first={index === 0}
              last={index === words.length - 1}
              status={answers[index]}
            />

            <View style={styles.statistics}>
              <Text style={styles.green}>
                Đã nhớ: {remembered}
              </Text>

              <Text style={styles.orange}>
                Cần ôn: {
                  words.filter(
                    (_, i) => answers[i] === 'review'
                  ).length
                }
              </Text>
            </View>
          </View>
        )}

        <Text style={styles.footer}>
          React Native | Bài 2 – BT09
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,
  },
  content: {
    padding: 20,
    paddingBottom: 30,
    width: '100%',
    maxWidth: 550,
    alignSelf: 'center',
  },
  header: {
    paddingBottom: 20,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  logo: {
    color: '#38BDF8',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSub: {
    color: '#94A3B8',
    fontSize: 12,
    letterSpacing: 3,
    marginTop: 8,
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 22,
  },
  banner: {
    backgroundColor: '#164E63',
    borderRadius: 18,
    padding: 20,
    marginBottom: 25,
  },
  bannerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  bannerText: {
    color: '#A5F3FC',
    marginTop: 5,
  },
  sectionTitle: {
    color: 'white',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  homeButton: {
    color: '#38BDF8',
    marginBottom: 20,
    fontSize: 15,
  },
  status: {
    color: '#CBD5E1',
    textAlign: 'center',
    marginBottom: 18,
  },
  statistics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#1E293B',
    padding: 17,
    borderRadius: 12,
    marginTop: 8,
  },
  green: {
    color: '#4ADE80',
    fontWeight: 'bold',
  },
  orange: {
    color: '#FBBF24',
    fontWeight: 'bold',
  },
  footer: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 30,
    fontSize: 12,
  },
});
