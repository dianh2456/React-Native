import React, {
  useRef,
  useMemo
} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  PanResponder,
  StyleSheet
} from 'react-native';

export default function NoteCard({
  note,
  onEdit,
  onDelete,
  onCopy,
  onImportant
}) {

  const position = useRef(
    new Animated.Value(0)
  ).current;

  const resetPosition = () => {
    Animated.spring(position, {
      toValue: 0,
      useNativeDriver: true
    }).start();
  };

  const panResponder = useMemo(() =>
    PanResponder.create({

      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 12 &&
        Math.abs(gesture.dx) >
        Math.abs(gesture.dy) * 1.5,

      onPanResponderMove: (_, gesture) => {
        position.setValue(
          Math.max(-140, Math.min(140, gesture.dx))
        );
      },

      onPanResponderRelease: (_, gesture) => {
        resetPosition();

        if (gesture.dx < -85) {
          onDelete(note.id);
        }

        if (gesture.dx > 85) {
          onImportant(note.id, true);
        }
      },

      onPanResponderTerminate: resetPosition

    }), [note.id, onDelete, onImportant, position]);

  return (
    <View style={styles.wrapper}>

      <View style={styles.background}>
        <Text style={styles.swipeStar}>
          ★ QUAN TRỌNG
        </Text>

        <Text style={styles.swipeDelete}>
          XÓA ×
        </Text>
      </View>

      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.card,
          note.important && styles.importantCard,
          {
            transform: [
              { translateX: position }
            ]
          }
        ]}
      >

        <View style={styles.top}>

          <Text style={styles.category}>
            // {note.category.toUpperCase()}
          </Text>

          <TouchableOpacity
            onPress={() => onImportant(note.id)}
          >
            <Text style={[
              styles.star,
              note.important && styles.activeStar
            ]}>
              {note.important ? '★' : '☆'}
            </Text>
          </TouchableOpacity>

        </View>

        <Text style={styles.title}>
          {note.title}
        </Text>

        <Text style={styles.content}>
          {note.content}
        </Text>

        <Text style={styles.date}>
          UPDATED / {note.updatedAt}
        </Text>

        <View style={styles.actions}>

          <TouchableOpacity
            onPress={() => onCopy(note)}
          >
            <Text style={styles.copy}>
              ▣ Sao chép
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onEdit(note)}
          >
            <Text style={styles.edit}>
              ✎ Sửa
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onDelete(note.id)}
          >
            <Text style={styles.delete}>
              × Xóa
            </Text>
          </TouchableOpacity>

        </View>

      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({

  wrapper: {
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 14
  },

  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#34363a',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 13
  },

  swipeStar: {
    color: '#a3b18a',
    fontWeight: '800',
    fontSize: 11
  },

  swipeDelete: {
    color: '#e28a92',
    fontWeight: '800'
  },

  card: {
    backgroundColor: '#222225',
    padding: 17,
    borderWidth: 1,
    borderColor: '#39393c',
    borderLeftWidth: 4,
    borderLeftColor: '#69527d',
    borderRadius: 6
  },

  importantCard: {
    borderColor: '#74845b',
    borderLeftColor: '#a3b18a'
  },

  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  category: {
    color: '#b7a3ce',
    fontSize: 11,
    letterSpacing: 1,
    fontWeight: '800'
  },

  star: {
    fontSize: 27,
    color: '#77777b'
  },

  activeStar: {
    color: '#a3b18a'
  },

  title: {
    color: '#efeff1',
    fontSize: 21,
    fontWeight: '900',
    fontStyle: 'italic',
    marginVertical: 8
  },

  content: {
    color: '#b6b6bc',
    fontSize: 14,
    lineHeight: 22
  },

  date: {
    color: '#818188',
    fontSize: 10,
    marginTop: 13
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#39393c',
    paddingTop: 13,
    marginTop: 13
  },

  copy: {
    color: '#a3b18a',
    fontWeight: '700'
  },

  edit: {
    color: '#b7a3ce',
    fontWeight: '700'
  },

  delete: {
    color: '#e28a92',
    fontWeight: '700'
  }

});