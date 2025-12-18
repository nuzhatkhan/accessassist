import React, { useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  ScrollView,
  TextInput,
  Alert,
  Platform,
} from 'react-native';
import Tts from 'react-native-tts';

const { width } = Dimensions.get('window');
const CARD_PADDING = 20;
const BUTTON_WIDTH = Math.min(520, width - 48);

export default function TextToAudioScreen({ onBack = () => {} }) {
  const [playing, setPlaying] = useState(false);
  const [text, setText] = useState(
    'Lorem ipsum dolor sit amet, vis no eroribus hendrerit concludatur. Nec ei vocent commodo omneisque, has ex partiendo argumentum.'
  );
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);

  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    let mounted = true;

    Tts.getInitStatus && Tts.getInitStatus()
      .then(() => {
        // Defaults — adjust as needed
        Tts.setDefaultLanguage && Tts.setDefaultLanguage('en-US');
        Tts.setDefaultRate && Tts.setDefaultRate(0.5);
        Tts.setDefaultPitch && Tts.setDefaultPitch(1.0);

        // Load voices (optional)
        Tts.voices &&
          Tts.voices()
            .then(vs => {
              if (!mounted) return;
              const filtered = vs.filter(v => v && (v.language || v.id));
              setVoices(filtered);
              if (filtered.length > 0) {
                const firstId = filtered[0].id || filtered[0].voiceId;
                if (firstId) {
                  setSelectedVoice(firstId);
                  // Setting voice is optional — may be platform dependent
                  try {
                    Tts.setDefaultVoice && Tts.setDefaultVoice(firstId);
                  } catch (e) {
                    /* ignore */
                  }
                }
              }
            })
            .catch(() => {
              // ignore voice enumeration errors
            });
      })
      .catch(err => {
        console.warn('TTS init error', err);
        Alert.alert('TTS Unavailable', 'Text-to-Speech is not available on this device.');
      });

    // Create listeners in a way compatible with different versions of react-native-tts:
    // - Some versions return a subscription object with .remove()
    // - Older versions expect Tts.removeEventListener(type, callback)
    const onStart = () => setPlaying(true);
    const onFinish = () => setPlaying(false);
    const onCancel = () => setPlaying(false);

    let startSub = null;
    let finishSub = null;
    let cancelSub = null;

    try {
      // try the modern API first
      startSub = Tts.addEventListener && Tts.addEventListener('tts-start', onStart);
      finishSub = Tts.addEventListener && Tts.addEventListener('tts-finish', onFinish);
      cancelSub = Tts.addEventListener && Tts.addEventListener('tts-cancel', onCancel);
    } catch (e) {
      // fallback: some older RN-TTS versions might throw — ignore here
    }

    return () => {
      mounted = false;

      // cleanup listeners safely for both API shapes
      try {
        if (startSub && typeof startSub.remove === 'function') startSub.remove();
        else if (Tts.removeEventListener) Tts.removeEventListener('tts-start', onStart);
      } catch (e) {
        // ignore
      }

      try {
        if (finishSub && typeof finishSub.remove === 'function') finishSub.remove();
        else if (Tts.removeEventListener) Tts.removeEventListener('tts-finish', onFinish);
      } catch (e) {
        // ignore
      }

      try {
        if (cancelSub && typeof cancelSub.remove === 'function') cancelSub.remove();
        else if (Tts.removeEventListener) Tts.removeEventListener('tts-cancel', onCancel);
      } catch (e) {
        // ignore
      }

      // stop any ongoing speech
      try {
        Tts.stop && Tts.stop();
      } catch (e) {
        // ignore
      }
    };
  }, []);

  const togglePlay = async () => {
    if (playing) {
      Tts.stop && Tts.stop();
      setPlaying(false);
      return;
    }

    // pulse animation
    Animated.sequence([
      Animated.timing(pulseAnim, { toValue: 1.08, duration: 180, useNativeDriver: true }),
      Animated.timing(pulseAnim, { toValue: 1, duration: 180, useNativeDriver: true }),
    ]).start();

    // If voice selected, attempt to set it
    if (selectedVoice) {
      try {
        Tts.setDefaultVoice && Tts.setDefaultVoice(selectedVoice);
      } catch (e) {
        // ignore if not supported
      }
    }

    // Speak the user-entered text
    const speakText = text && text.trim().length > 0 ? text : 'Please enter some text to speak.';
    Tts.speak && Tts.speak(speakText);
    setPlaying(true);
  };

  const handleStopAndBack = () => {
    try {
      Tts.stop && Tts.stop();
    } catch (e) {
      // ignore
    }
    setPlaying(false);
    onBack();
  };

  const handleCopy = () => {
    // If you want actual clipboard copy, install @react-native-clipboard/clipboard and use it here.
    Alert.alert('Copy', 'Copy action not implemented. Install @react-native-clipboard/clipboard to enable.');
  };

  const handleDelete = () => {
    Alert.alert('Delete', 'Clear text?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear', style: 'destructive', onPress: () => setText('') },
    ]);
  };

  const handleSave = () => {
    // Implement persistence (AsyncStorage) if you want real saving
    Alert.alert('Save', 'Save action not implemented. Implement AsyncStorage or your backend.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={handleStopAndBack} style={styles.backButton}>
            <Text style={styles.backText}>‹ Back</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>Text to Speech</Text>

        <Animated.View style={[styles.playCircleWrap, { transform: [{ scale: pulseAnim }] }]}>
          <TouchableOpacity activeOpacity={0.85} onPress={togglePlay} style={styles.playCircle}>
            <Text style={styles.playIcon}>🔊</Text>
          </TouchableOpacity>
        </Animated.View>

        <Text style={styles.playLabel}>{playing ? 'Playing...' : 'Tap to play'}</Text>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Text:</Text>

          <TextInput
            value={text}
            onChangeText={setText}
            multiline
            placeholder="Type text to convert to speech..."
            placeholderTextColor="#9aa0a6"
            style={styles.textInput}
            textAlignVertical="top"
            numberOfLines={6}
            returnKeyType="done"
          />

          <View style={styles.cardActions}>
            <TouchableOpacity style={[styles.circleAction, styles.yellowAction]} onPress={handleCopy}>
              <Text style={styles.actionEmoji}>📋</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.circleAction, styles.redAction]} onPress={handleDelete}>
              <Text style={styles.actionEmoji}>🗑️</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.saveButton} activeOpacity={0.85} onPress={handleSave}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>

        <View style={{ height: Platform.OS === 'ios' ? 40 : 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    paddingHorizontal: 24,
    paddingTop: 14,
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
    fontSize: 28,
    fontWeight: '800',
    color: '#2b2b2b',
    marginTop: 6,
    marginBottom: 18,
  },
  playCircleWrap: {
    marginTop: 8,
  },
  playCircle: {
    width: 156,
    height: 156,
    borderRadius: 78,
    backgroundColor: '#4a90e2',
    justifyContent: 'center',
    alignItems: 'center',
    // shadow
    shadowColor: '#2b6ca7',
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
    elevation: 6,
  },
  playIcon: {
    fontSize: 56,
    color: '#fff',
  },
  playLabel: {
    marginTop: 12,
    fontSize: 16,
    color: '#5b6169',
  },
  card: {
    marginTop: 22,
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: CARD_PADDING,
    // soft border
    borderWidth: 1,
    borderColor: '#f0f0f0',
    // shadow
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  cardLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2b2b2b',
    marginBottom: 12,
    textAlign: 'center',
  },
  textInput: {
    minHeight: 120,
    fontSize: 15,
    color: '#3d4952',
    lineHeight: 22,
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#fbfbfd',
    borderWidth: 1,
    borderColor: '#f1f3f5',
  },
  cardActions: {
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  circleAction: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  yellowAction: {
    backgroundColor: '#ffd86b',
    alignSelf: 'flex-start',
  },
  redAction: {
    backgroundColor: '#ff7b74',
    alignSelf: 'flex-end',
  },
  actionEmoji: {
    fontSize: 22,
  },
  saveButton: {
    marginTop: 26,
    width: BUTTON_WIDTH,
    backgroundColor: '#ff8369',
    paddingVertical: 16,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    // shadow
    shadowColor: '#ff8369',
    shadowOpacity: 0.16,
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