export const COLORS = {
  background: '#0C0E13',
  surface: '#171A22',
  card: '#191D29',
  border: '#2C303B',
  primary: '#A4A8FF',
  white: '#F4F5FA',
  muted: '#9298AD',
  green: '#7ED9CE',
  danger: '#FF8291',
};

export const CATEGORIES = [
  { name: 'Học tập', color: '#A4A8FF', icon: '▤' },
  { name: 'Công việc', color: '#7ED9CE', icon: '▣' },
  { name: 'Cá nhân', color: '#E8BC90', icon: '◎' },
  { name: 'Ý tưởng', color: '#D9A8E6', icon: '✧' },
];

export const categoryColor = (name) =>
  CATEGORIES.find((item) => item.name === name)?.color ||
  COLORS.primary;