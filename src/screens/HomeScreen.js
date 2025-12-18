import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  Platform,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

/**
 * HomeScreen
 * - Added optional onOpenTextToAudio, onOpenSpeechToText, onOpenObjectDetection and onOpenSignLang props
 *   so the feature cards can open respective screens.
 */
export default function HomeScreen({
  onOpenTextToAudio = () => {},
  onOpenSpeechToText = () => {},
  onOpenObjectDetection = () => {},
  onOpenSignLang = () => {},
}) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" />
      <ScrollView contentContainerStyle={styles.container}>
        {/* Avatar / Logo */}
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>🤖</Text>
          </View>
        </View>

        {/* Title */}
        <Text style={styles.sectionTitle}>Features</Text>

        {/* Search */}
        <View style={styles.searchBarContainer}>
          <TextInput
            style={styles.searchBar}
            placeholder="Search..."
            placeholderTextColor="#7a7a7a"
            returnKeyType="search"
          />
        </View>

        {/* Feature Cards */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.featureCard, styles.cardGreen]}
          onPress={onOpenTextToAudio}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconCircle, { backgroundColor: 'rgba(0,128,88,0.12)' }]}>
              <Text style={styles.iconEmoji}>💬</Text>
            </View>
            <Text style={styles.cardTitle}>Text To Voice</Text>
          </View>
          <Text style={styles.cardDesc}>
            For visually impaired users, written text is seamlessly converted into audio output.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.featureCard, styles.cardPurple]}
          onPress={onOpenSpeechToText}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconCircle, { backgroundColor: 'rgba(102,51,153,0.10)' }]}>
              <Text style={styles.iconEmoji}>🎤</Text>
            </View>
            <Text style={styles.cardTitle}>Voice To Text</Text>
          </View>
          <Text style={styles.cardDesc}>
            For hearing impaired users, spoken words are transformed into text or visual displays.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.featureCard, styles.cardCyan]}
          onPress={onOpenSignLang}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconCircle, { backgroundColor: 'rgba(0,160,200,0.10)' }]}>
              <Text style={styles.iconEmoji}>🧠</Text>
            </View>
            <Text style={styles.cardTitle}>Sign Language</Text>
          </View>
          <Text style={styles.cardDesc}>
            For speech impaired users, visual signs are instantly converted into text or vice versa.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={[styles.featureCard, styles.cardYellow]}
          onPress={onOpenObjectDetection}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconCircle, { backgroundColor: 'rgba(255, 215, 0, 0.15)' }]}>
              <Text style={styles.iconEmoji}>🔍</Text>
            </View>
            <Text style={styles.cardTitle}>Object Detection</Text>
          </View>
          <Text style={styles.cardDesc}>For visually impaired users, the camera detects surrounding objects.</Text>
        </TouchableOpacity>

        <View style={{ height: 88 }} /> {/* spacing for the floating mic */}
      </ScrollView>

      {/* Floating Microphone Button */}
      <TouchableOpacity style={styles.micButton} activeOpacity={0.8}>
        <View style={styles.micInner}>
          <Text style={styles.micEmoji}>🎤</Text>
        </View>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  cardYellow: {
    backgroundColor: '#f3eac8ff',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0,
  },
  container: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
  },
  avatarWrap: {
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    backgroundColor: '#e8fdf3',
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#0a0a0a',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 6,
  },
  avatarEmoji: {
    fontSize: 44,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2b2b2b',
    marginTop: 8,
    marginBottom: 12,
  },
  searchBarContainer: {
    marginBottom: 12,
  },
  searchBar: {
    backgroundColor: '#f6f7fb',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    fontSize: 16,
    color: '#222',
    borderWidth: 0,
  },
  featureCard: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    // shadow
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconEmoji: {
    fontSize: 18,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f1724',
  },
  cardDesc: {
    fontSize: 14,
    color: '#2f3b47',
    lineHeight: 20,
    marginTop: 4,
  },

  // colors for cards
  cardGreen: {
    backgroundColor: '#dff7ea',
  },
  cardPurple: {
    backgroundColor: '#f1eaff',
  },
  cardCyan: {
    backgroundColor: '#e7fbff',
  },

  // mic button
  micButton: {
    position: 'absolute',
    bottom: 18,
    left: (width - 72) / 2, // center horizontally
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  micInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#ff4d6d',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ff4d6d',
    shadowOpacity: 0.28,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  micEmoji: {
    fontSize: 26,
    color: '#fff',
  },
});