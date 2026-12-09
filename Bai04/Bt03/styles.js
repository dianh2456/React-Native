import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#09121F'
  },

  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 14
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
    gap: 12
  },

  brandIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#153D42',
    borderWidth: 1,
    borderColor: '#4DEBD0',
    justifyContent: 'center',
    alignItems: 'center'
  },

  brandLetter: {
    fontSize: 32,
    fontWeight: '900',
    color: '#4DEBD0',
    fontStyle: 'italic'
  },

  eyebrow: {
    color: '#4DEBD0',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.4
  },

  brand: {
    fontSize: 25,
    fontWeight: '900',
    color: '#F5FAFF',
    letterSpacing: 1
  },

  subtitle: {
    fontSize: 12,
    color: '#8C9EB5',
    marginTop: 4
  },

  onlineDot: {
    width: 9,
    height: 9,
    borderRadius: 9,
    backgroundColor: '#4DEBD0'
  },

  dashboard: {
    flexDirection: 'row',
    gap: 9,
    marginBottom: 20
  },

  statCard: {
    flex: 1,
    backgroundColor: '#132334',
    borderRadius: 15,
    padding: 12,
    borderWidth: 1,
    borderColor: '#22384B'
  },

  statLabel: {
    color: '#9CAFC5',
    fontSize: 10,
    fontWeight: '700'
  },

  statNumber: {
    fontSize: 28,
    fontWeight: '900',
    color: '#4DEBD0',
    marginVertical: 6
  },

  statLine: {
    width: 30,
    height: 3,
    borderRadius: 3
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: '#122131',
    borderRadius: 14,
    padding: 5,
    gap: 4,
    marginBottom: 18
  },

  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center'
  },

  tabActive: {
    backgroundColor: '#4DEBD0'
  },

  tabText: {
    color: '#9CAFC5',
    fontWeight: '700',
    fontSize: 13
  },

  tabTextActive: {
    color: '#09121F'
  },

  sectionTitle: {
    color: '#F5FAFF',
    fontSize: 21,
    fontWeight: '800',
    marginBottom: 5
  },

  sectionSubtitle: {
    color: '#8298B1',
    fontSize: 12,
    marginBottom: 14
  },

  input: {
    backgroundColor: '#132334',
    color: '#F5FAFF',
    borderWidth: 1,
    borderColor: '#2B4258',
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 12,
    fontSize: 15
  },

  filterLabel: {
    color: '#90A5BC',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 12,
    marginBottom: 8
  },

  chip: {
    backgroundColor: '#142638',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#294056',
    marginRight: 7
  },

  chipActive: {
    backgroundColor: '#173F43',
    borderColor: '#4DEBD0'
  },

  chipText: {
    color: '#A9BCD1',
    fontSize: 12,
    fontWeight: '600'
  },

  chipTextActive: {
    color: '#4DEBD0'
  },

  list: {
    paddingTop: 12,
    paddingBottom: 16
  },

  countText: {
    color: '#8C9EB5',
    fontSize: 12,
    marginTop: 14
  },

  card: {
    backgroundColor: '#132334',
    borderRadius: 17,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#24394F'
  },

  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#1C4348',
    justifyContent: 'center',
    alignItems: 'center'
  },

  avatarText: {
    color: '#4DEBD0',
    fontWeight: '900',
    fontSize: 17
  },

  cardTitle: {
    color: '#F1F6FF',
    fontSize: 16,
    fontWeight: '800'
  },

  cardSubtitle: {
    color: '#8DA5BE',
    fontSize: 12,
    marginTop: 5
  },

  scoreBox: {
    alignItems: 'center',
    paddingHorizontal: 6
  },

  score: {
    fontSize: 23,
    color: '#4DEBD0',
    fontWeight: '900'
  },

  smallText: {
    fontSize: 9,
    color: '#8298B1',
    fontWeight: '700',
    letterSpacing: 0.7
  },

  info: {
    color: '#A1B3C8',
    fontSize: 11,
    marginVertical: 3
  },

  line: {
    height: 1,
    backgroundColor: '#2A3C50',
    marginVertical: 13
  },

  actions: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 13
  },

  button: {
    backgroundColor: '#4DEBD0',
    paddingVertical: 13,
    paddingHorizontal: 10,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center'
  },

  buttonText: {
    color: '#09121F',
    fontSize: 13,
    fontWeight: '800'
  },

  secondaryButton: {
    backgroundColor: '#20354D'
  },

  secondaryText: {
    color: '#9AC8FF'
  },

  dangerButton: {
    backgroundColor: '#402733'
  },

  dangerText: {
    color: '#FF8E9E'
  },

  footer: {
    paddingVertical: 10,
    paddingBottom: 15
  },

  footerText: {
    color: '#627991',
    fontSize: 9,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 1.4,
    marginTop: 12
  },

  progressTrack: {
    height: 9,
    borderRadius: 10,
    backgroundColor: '#263A50',
    overflow: 'hidden',
    marginVertical: 15
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#4DEBD0',
    borderRadius: 10
  },

  modal: {
    flex: 1,
    backgroundColor: '#09121F',
    padding: 20
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 25
  },

  closeText: {
    color: '#FF8E9E',
    fontWeight: '700',
    padding: 10
  },

  fieldLabel: {
    color: '#B4C5D8',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8
  },

  empty: {
    paddingVertical: 40,
    alignItems: 'center'
  },

  emptyText: {
    color: '#8DA5BE',
    fontSize: 14,
    textAlign: 'center'
  },

  center: {
    flex: 1,
    backgroundColor: '#09121F',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25
  },

  loadingText: {
    color: '#4DEBD0',
    marginTop: 16,
    textAlign: 'center'
  },

  errorBox: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#402733',
    marginBottom: 14
  },

  errorText: {
    color: '#FF8E9E',
    fontSize: 13
  }
});