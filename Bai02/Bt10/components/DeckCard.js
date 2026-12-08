
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function DeckCard({ deck, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.icon}>{deck.icon}</Text>

      <View style={styles.info}>
        <Text style={styles.name}>{deck.name}</Text>
        <Text style={styles.desc}>{deck.description}</Text>
        <Text style={styles.count}>
          {deck.words.length} từ vựng
        </Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  icon: { fontSize: 42, marginRight: 18 },
  info: { flex: 1 },
  name: { color: 'white', fontSize: 21, fontWeight: 'bold' },
  desc: { color: '#CBD5E1', marginTop: 5 },
  count: { color: '#38BDF8', marginTop: 7 },
  arrow: { color: '#38BDF8', fontSize: 32 },
});
