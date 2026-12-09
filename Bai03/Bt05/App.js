
import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Text,
} from 'react-native';

import Header from './components/Header';
import AppStatusCard from './components/AppStatusCard';
import NetworkCard from './components/NetworkCard';
import TimeCard from './components/TimeCard';
import EventHistory from './components/EventHistory';
import Footer from './components/Footer';

import useDeviceState from './hooks/useDeviceState';
import { COLORS } from './theme';

export default function App() {
  const {
    appState,
    network,
    background,
    foreground,
    events,
  } = useDeviceState();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.background}
      />

      <View style={styles.glowOne} />
      <View style={styles.glowTwo} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <Header />

        <Text style={styles.sectionTitle}>
          01 / SYSTEM OVERVIEW
        </Text>

        <AppStatusCard appState={appState} />

        <NetworkCard network={network} />

        <Text style={styles.sectionTitle}>
          02 / LIFECYCLE TRACKING
        </Text>

        <TimeCard
          background={background}
          foreground={foreground}
        />

        <Text style={styles.sectionTitle}>
          03 / ACTIVITY TIMELINE
        </Text>

        <EventHistory events={events} />

        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 25,
    paddingBottom: 25,
  },
  sectionTitle: {
    color: COLORS.primary,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: 'bold',
    marginBottom: 12,
    marginTop: 5,
  },
  glowOne: {
    position: 'absolute',
    width: 270,
    height: 270,
    borderRadius: 150,
    backgroundColor: '#7C3AED',
    opacity: 0.07,
    top: -120,
    right: -100,
  },
  glowTwo: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#06B6D4',
    opacity: 0.06,
    bottom: 0,
    left: -100,
  },
});
