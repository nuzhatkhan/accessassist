import React, { useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function SpeechToTextScreen({ onBack = () => {} }) {
  const [recording, setRecording] = useState(false);
  const [transcript] = useState(
    'Lorem ipsum dolor sit amet, vis no eroribus hendrerit consetetur. Nec ei vocent commodo omneisque, has ex partiendo argumentum.'
  );
  const pulse = useRef(new Animated.Value(1)).current;

  const toggleRecord = () => {
    // simple UI toggle + pulse animation
    setRecording(prev => !prev);
    Animated.sequence([
      Animated.timing(pulse, { toValue: 1.08, duration: 180, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 1, duration: 180, useNativeDriver: true }),
    ]).start();
  };

  const handleCopy = () => {
    Alert.alert('Copy', 'Copy action (implement clipboard if needed).');
  };

  const handleDelete = () => {
    Alert.alert('Delete', 'Delete action (implement as needed).');
  };

  const handleSave = () => {
    Alert.alert('Save', 'Save action (implement persistence if needed).');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        {/* Top Back Row */}
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>
        </View>

        {/* Title */}
        <Text style={styles.title}>Speech to Text</Text>

        {/* Big Mic */}
        <Animated.View style={[styles.micWrap, { transform: [{ scale: pulse }] }]}>
          <TouchableOpacity activeOpacity={0.85} onPress={toggleRecord} style={styles.micCircle}>
            <Text style={styles.micIcon}>🎤</Text>
          </TouchableOpacity>
        </Animated.View>

        <Text style={styles.subtitle}>{recording ? 'Recording...' : 'Tap to record'}</Text>

        {/* playback / waveform row */}
        <View style={styles.playbackRow}>
          <TouchableOpacity style={styles.smallPlay}>
            <Text style={styles.playTriangle}>▶</Text>
          </TouchableOpacity>

          <View style={styles.waveContainer}>
            {/* simple static waveform bars */}
            <View style={[styles.bar, { height: 8 }]} />
            <View style={[styles.bar, { height: 16 }]} />
            <View style={[styles.bar, { height: 10 }]} />
            <View style={[styles.bar, { height: 20 }]} />
            <View style={[styles.bar, { height: 12 }]} />
            <View style={[styles.bar, { height: 6 }]} />
            <View style={[styles.bar, { height: 14 }]} />
          </View>

          <Text style={styles.timer}>00:03:37</Text>
        </View>

        {/* Text Card */}
        <View style={styles.cardWrap}>
          <View style={styles.card}>
            <Text style={styles.cardLabel}>Text:</Text>
            <Text style={styles.cardText}>{transcript}</Text>

            {/* Actions INSIDE the card */}
            <View style={styles.cardActions}>
              <TouchableOpacity style={[styles.actionButton, styles.yellowAction]} onPress={handleCopy}>
                <Text style={styles.actionEmoji}>📋</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.actionButton, styles.redAction]} onPress={handleDelete}>
                <Text style={styles.actionEmoji}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} activeOpacity={0.9} onPress={handleSave}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>

        <View style={{ height: Platform.OS === 'ios' ? 36 : 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const CARD_PADDING = 18;
const SAVE_WIDTH = Math.min(360, width - 80);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    paddingHorizontal: 22,
    paddingTop: 12,
    alignItems: 'center',
  },
  headerRow: {
    alignSelf: 'stretch',
    marginBottom: 6,
  },
  backButton: {
    paddingVertical: 6,
    paddingHorizontal: 2,
  },
  backText: {
    color: '#0f6b5a',
    fontSize: 15,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2b2b2b',
    marginTop: 6,
    marginBottom: 10,
  },
  micWrap: {
    marginTop: 10,
  },
  micCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#2f7fe6',
    justifyContent: 'center',
    alignItems: 'center',
    // shadow
    shadowColor: '#2f7fe6',
    shadowOpacity: 0.2,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  micIcon: {
    fontSize: 48,
    color: '#fff',
  },
  subtitle: {
    marginTop: 12,
    color: '#5b6169',
    fontSize: 15,
  },
  playbackRow: {
    marginTop: 18,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  smallPlay: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#ff7b4f',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  playTriangle: {
    color: '#fff',
    fontWeight: '700',
  },
  waveContainer: {
    flex: 1,
    height: 26,
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 6,
  },
  bar: {
    width: 6,
    backgroundColor: '#e85d4f',
    marginHorizontal: 4,
    borderRadius: 3,
  },
  timer: {
    marginLeft: 12,
    color: '#f07b5f',
    fontSize: 12,
    fontWeight: '600',
  },
  cardWrap: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: CARD_PADDING,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    // shadow
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  cardLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2b2b2b',
    marginBottom: 10,
    textAlign: 'center',
  },
  cardText: {
    fontSize: 15,
    color: '#3d4952',
    lineHeight: 22,
    textAlign: 'left',
    marginBottom: 16,
  },
  /* Actions that sit inside the card */
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actionButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    // shadow
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  yellowAction: {
    backgroundColor: '#ffd86b',
  },
  redAction: {
    backgroundColor: '#ff7b74',
  },
  actionEmoji: {
    fontSize: 22,
  },
  saveButton: {
    marginTop: 40,
    width: SAVE_WIDTH,
    backgroundColor: '#ff6b5c',
    paddingVertical: 14,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    // shadow
    shadowColor: '#ff6b5c',
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  saveText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});