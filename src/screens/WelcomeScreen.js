import React, { useRef, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  StatusBar,
  Platform,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function WelcomeScreen({ onGetStarted = () => {}, onHelp = () => {} }) {
  const scaleAnim = useRef(new Animated.Value(0.6)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 650,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim, fadeAnim]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" />
      <View style={styles.topSpacer} />

      

      

      <Animated.View style={[styles.logoWrap, { transform: [{ scale: scaleAnim }], opacity: fadeAnim }]}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoEmoji}>🤖</Text>
        </View>
      </Animated.View>

      <View style={styles.textWrap}>
        <Text style={styles.title}>AccessAssist</Text>
        <Text style={styles.subtitle}>"Communication is a human right, and technology can be the bridge."</Text>
      </View>

      <View style={styles.flexSpacer} />

      <View style={styles.footer}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.getStartedButton}
          onPress={onGetStarted}
          accessibilityLabel="Get Started"
        >
          <Text style={styles.getStartedText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.helpButton} onPress={onHelp} accessibilityLabel="Take Help">
          <Text style={styles.helpText}>Take Help</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const BUTTON_WIDTH = Math.min(560, width - 40);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0,
    alignItems: 'center',
  },
  topSpacer: {
    height: 28,
  },
  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  logoCircle: {
    width: 180,
    height: 180,
    borderRadius: 22,
    backgroundColor: '#e9f8f0', // pale green background
    borderWidth: 6,
    borderColor: '#d1f1e0',
    justifyContent: 'center',
    alignItems: 'center',
    // shadow
    shadowColor: '#0b3b2a',
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  logoEmoji: {
    fontSize: 86,
  },
  textWrap: {
    marginTop: 22,
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0f1724',
    letterSpacing: 0.6,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: '#55707a',
    textAlign: 'center',
    maxWidth: 320,
  },
  flexSpacer: {
    flex: 1,
  },
  footer: {
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'ios' ? 28 : 18,
    alignItems: 'center',
  },
  getStartedButton: {
    width: BUTTON_WIDTH,
    backgroundColor: '#0fa36b',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    // shadow
    shadowColor: '#0fa36b',
    shadowOpacity: 0.22,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  getStartedText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  helpButton: {
    marginTop: 12,
    paddingVertical: 8,
  },
  helpText: {
    color: '#0fa36b',
    fontSize: 15,
    fontWeight: '600',
  },
});