import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput
} from 'react-native';

import { styles } from './styles';

export function Button({
  title,
  onPress,
  variant = 'primary'
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={[
        styles.button,
        variant === 'danger' && styles.dangerButton,
        variant === 'secondary' && styles.secondaryButton
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          variant === 'danger' && styles.dangerText,
          variant === 'secondary' && styles.secondaryText
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

export function Header() {
  return (
    <View style={styles.header}>
      <View style={styles.brandIcon}>
        <Text style={styles.brandLetter}>N</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.eyebrow}>
          PERSONAL DATABASE SYSTEM
        </Text>

        <Text style={styles.brand}>
          NEON CAMPUS
        </Text>

        <Text style={styles.subtitle}>
          Nguyễn Lê Duy Anh
        </Text>
      </View>

      <View style={styles.onlineDot} />
    </View>
  );
}

export function Dashboard({ overview }) {
  const items = [
    {
      label: 'SINH VIÊN',
      value: overview.students,
      color: '#4DEBD0'
    },
    {
      label: 'LỚP HỌC',
      value: overview.classes,
      color: '#8EBBFF'
    },
    {
      label: 'ĐIỂM TB',
      value: Number(overview.average || 0).toFixed(1),
      color: '#C3A6FF'
    }
  ];

  return (
    <View style={styles.dashboard}>
      {items.map(item => (
        <View key={item.label} style={styles.statCard}>
          <Text style={styles.statLabel}>
            {item.label}
          </Text>

          <Text
            style={[
              styles.statNumber,
              { color: item.color }
            ]}
          >
            {item.value}
          </Text>

          <View
            style={[
              styles.statLine,
              { backgroundColor: item.color }
            ]}
          />
        </View>
      ))}
    </View>
  );
}

export function StudentCard({
  student,
  onEdit,
  onDelete
}) {
  const initials = student.fullname
    .split(' ')
    .slice(-2)
    .map(word => word[0])
    .join('')
    .toUpperCase();

  return (
    <View style={styles.card}>
      <View style={styles.cardRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {initials}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>
            {student.fullname}
          </Text>

          <Text style={styles.cardSubtitle}>
            {student.code} • {student.class_name}
          </Text>
        </View>

        <View style={styles.scoreBox}>
          <Text style={styles.score}>
            {Number(student.score).toFixed(1)}
          </Text>

          <Text style={styles.smallText}>
            ĐIỂM
          </Text>
        </View>
      </View>

      <View style={styles.line} />

      <Text style={styles.info}>
        EMAIL: {student.email}
      </Text>

      <Text style={styles.info}>
        PHONE: {student.phone}
      </Text>

      <View style={styles.actions}>
        <View style={{ flex: 1 }}>
          <Button
            title="Chỉnh sửa"
            variant="secondary"
            onPress={() => onEdit(student)}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Button
            title="Xóa sinh viên"
            variant="danger"
            onPress={() => onDelete(student)}
          />
        </View>
      </View>
    </View>
  );
}

export function ClassCard({
  item,
  onEdit,
  onDelete
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardRow}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            CL
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>
            {item.name}
          </Text>

          <Text style={styles.cardSubtitle}>
            {item.total || 0} sinh viên
          </Text>
        </View>

        <Text style={styles.score}>
          #{String(item.id).padStart(2, '0')}
        </Text>
      </View>

      <View style={styles.actions}>
        <View style={{ flex: 1 }}>
          <Button
            title="Sửa lớp"
            variant="secondary"
            onPress={() => onEdit(item)}
          />
        </View>

        <View style={{ flex: 1 }}>
          <Button
            title="Xóa lớp"
            variant="danger"
            onPress={() => onDelete(item)}
          />
        </View>
      </View>
    </View>
  );
}

export function StatisticsCard({ item }) {
  const average = Number(item.average || 0);

  return (
    <View style={styles.card}>
      <View style={styles.cardRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>
            {item.name}
          </Text>

          <Text style={styles.cardSubtitle}>
            Tổng số: {item.total} sinh viên
          </Text>
        </View>

        <Text style={styles.statNumber}>
          {average.toFixed(2)}
        </Text>
      </View>

      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressFill,
            {
              width: `${Math.min(100, average * 10)}%`
            }
          ]}
        />
      </View>

      <Text style={styles.smallText}>
        ĐIỂM TRUNG BÌNH TRÊN THANG 10
      </Text>
    </View>
  );
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default'
}) {
  return (
    <View style={{ marginBottom: 15 }}>
      <Text style={styles.fieldLabel}>
        {label}
      </Text>

      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#64758B"
        keyboardType={keyboardType}
        autoCapitalize="none"
      />
    </View>
  );
}

export function Chip({
  title,
  active,
  onPress
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.chip,
        active && styles.chipActive
      ]}
    >
      <Text
        style={[
          styles.chipText,
          active && styles.chipTextActive
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}