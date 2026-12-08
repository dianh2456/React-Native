export const COLORS = {
  background: '#FFF8F0',
  white: '#FFFFFF',
  primary: '#995438',
  primaryDark: '#623D2B',
  secondary: '#F3DFCC',
  text: '#38271F',
  muted: '#927D70',
  border: '#EAD9CB',
  danger: '#C84D4D',
  success: '#32845A',
};

export const money = (value) =>
  new Intl.NumberFormat('vi-VN').format(value) + ' đ';