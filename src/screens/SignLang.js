import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  StatusBar,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

/**
 * SignLang screen
 * - Presents two main actions:
 *   1) Sign Language -> Text
 *   2) Text -> Hand Sign (visual)
 *
 * Props:
 * - onOpenSignToText: () => void
 * - onOpenTextToSign: () => void
 * - onBack: () => void
 *
 * This is a UI-only screen consistent with the app's existing color scheme.
 */
export default function SignLang({
  onOpenSignToText = () => {},
  onOpenTextToSign = () => {},
  onBack = () => {},
}) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" />
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
       
      </View>

      <View style={styles.container}>
        <Text style={styles.title}>Sign Language</Text>
        <Text style={styles.subtitle}>
          Choose an option to convert between sign and text.
        </Text>

        <TouchableOpacity
          style={[styles.card, styles.cardGreen]}
          activeOpacity={0.86}
          onPress={onOpenSignToText}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconCircle, { backgroundColor: 'rgba(0,128,88,0.12)' }]}>
              <Text style={styles.iconEmoji}>👋</Text>
            </View>
            <Text style={styles.cardTitle}>Sign → Text</Text>
          </View>
          <Text style={styles.cardDesc}>
            Use the camera to read hand signs and convert them into readable text.
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.cardCyan]}
          activeOpacity={0.86}
          onPress={onOpenTextToSign}
        >
          <View style={styles.cardHeader}>
            <View style={[styles.iconCircle, { backgroundColor: 'rgba(0,160,200,0.10)' }]}>
              <Text style={styles.iconEmoji}>🔤</Text>
            </View>
            <Text style={styles.cardTitle}>Text → Sign</Text>
          </View>
          <Text style={styles.cardDesc}>
            Type text and see corresponding hand sign animations or images for each word.
          </Text>
        </TouchableOpacity>

        <View style={{ height: 36 }} />

        <Text style={styles.hintTitle}>Tips</Text>
        <Text style={styles.hintText}>
          For best results hold the hand steady in front of the camera and use a plain background for sign
          recognition. For Text→HandSign you can tap any generated sign to enlarge it.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const PADDING = 20;
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ? Math.max(StatusBar.currentHeight - 18, 0) : 6) : 0,
    
  },
  headerRow: {
    height: 54, 
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: '#f0f0f0',
    borderBottomWidth: 1,
  },
  backButton: {
    padding: 8,
  },
  backText: {
    color: '#0f6b5a',
    fontSize: 18,
    fontWeight: '700',
   
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2b2b2b',
  },
  container: {
    padding: PADDING,
    marginTop: 18, 
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#2b2b2b',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: '#5b6169',
    marginBottom: 18,
  },
  card: {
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
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconEmoji: {
    fontSize: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f1724',
  },
  cardDesc: {
    fontSize: 14,
    color: '#2f3b47',
    lineHeight: 20,
    marginTop: 6,
  },

  // color variants (consistent with your app)
  cardGreen: {
    backgroundColor: '#dff7ea',
  },
  cardCyan: {
    backgroundColor: '#e7fbff',
  },

  hintTitle: {
    marginTop: 8,
    fontWeight: '800',
    color: '#2b2b2b',
    textAlign: 'center',
  },
  hintText: {
    color: '#58636b',
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
});