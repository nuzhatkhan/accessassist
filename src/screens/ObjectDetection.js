import React, { useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  Alert,
  Platform,
} from 'react-native';

// safe dynamic import so app won't crash if react-native-tts is not installed/linked
let Tts = null;
try {
  // eslint-disable-next-line global-require
  const _tts = require('react-native-tts');
  Tts = _tts && (_tts.default || _tts);
} catch (e) {
  Tts = null;
}

const { width } = Dimensions.get('window');
const CAMERA_HEIGHT = Math.round((width - 48) * (4 / 3)); // visually pleasing ratio

const SAMPLE_OBJECTS = [
  'Person',
  'Chair',
  'Table',
  'Bottle',
  'Dog',
  'Car',
  'Tree',
  'Stairs',
  'Cat',
  'Laptop',
];

export default function ObjectDetection({ onBack = () => {} }) {
  const [detected, setDetected] = useState('No object detected');
  const [isDetecting, setIsDetecting] = useState(false);
  const intervalRef = useRef(null);
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // initialize tts defaults if available
    if (Tts && typeof Tts.getInitStatus === 'function') {
      Tts.getInitStatus()
        .then(() => {
          try {
            Tts.setDefaultLanguage && Tts.setDefaultLanguage('en-US');
            Tts.setDefaultRate && Tts.setDefaultRate(0.5);
            Tts.setDefaultPitch && Tts.setDefaultPitch(1.0);
          } catch (e) {
            // ignore
          }
        })
        .catch(() => {
          // TTS not available at runtime
        });
    }

    return () => {
      stopInterval();
      if (Tts && Tts.stop) {
        try {
          Tts.stop();
        } catch (e) {}
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const speak = (text) => {
    if (!text || text === 'No object detected') {
      Alert.alert('No object', 'There is no detected object to speak.');
      return;
    }

    if (Tts && Tts.speak) {
      try {
        Tts.speak(text);
      } catch (e) {
        Alert.alert('TTS error', 'Unable to speak. Check react-native-tts installation.');
      }
    } else {
      // fallback: simple alert so user knows result even without TTS
      Alert.alert('Detected', text);
    }
  };

  const simulateDetect = async () => {
    if (isDetecting) return;
    setIsDetecting(true);

    // small UX delay to simulate real detection work
    await new Promise((res) => setTimeout(res, 220));

    // pick a random object
    const obj = SAMPLE_OBJECTS[Math.floor(Math.random() * SAMPLE_OBJECTS.length)];
    setDetected(obj);

    // pulse animation for feedback
    Animated.sequence([
      Animated.timing(pulse, { toValue: 1.06, duration: 140, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 1, duration: 140, useNativeDriver: true }),
    ]).start();

    // speak the detected object name
    speak(obj);

    // keep "detecting" state for the length of speech / a short buffer
    // we don't await Tts.speak because API may not return a promise reliably, so use timeout
    setTimeout(() => {
      setIsDetecting(false);
    }, 800);
  };

  const startInterval = () => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(simulateDetect, 2500);
  };

  const stopInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const stopAndBack = () => {
    stopInterval();
    onBack();
  };

  const replayDetected = () => {
    if (detected && detected !== 'No object detected') speak(detected);
    else Alert.alert('No object', 'There is no detected object to play.');
  };

  const captureAgain = () => {
    // Allow immediate re-capture when previous detection finished
    simulateDetect();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={stopAndBack} style={styles.backButton}>
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Object Detection</Text>
        <View style={{ width: 48 }} /> {/* placeholder to balance header */}
      </View>

      <View style={styles.container}>
        {/* Camera scanner placeholder */}
        <Animated.View style={[styles.cameraWrap, { transform: [{ scale: pulse }] }]}>
          <View style={styles.camera}>
            {/* Crosshair / scanner overlay */}
            <View style={styles.crosshairHorizontal} />
            <View style={styles.crosshairVertical} />
            <View style={styles.cornerTopLeft} />
            <View style={styles.cornerTopRight} />
            <View style={styles.cornerBottomLeft} />
            <View style={styles.cornerBottomRight} />
            <Text style={styles.cameraHint}>Camera preview placeholder</Text>
            <Text style={styles.cameraHintSmall}>(Integrate your camera & model here)</Text>
          </View>
        </Animated.View>

        {/* Detected object label / chip */}
        <View style={styles.resultRow}>
          <Text style={styles.resultLabel}>Detected:</Text>
          <View style={styles.resultPill}>
            <Text style={styles.resultText}>{detected}</Text>
          </View>

          {/* Audio button to replay detection */}
          <TouchableOpacity
            style={styles.audioButton}
            onPress={replayDetected}
            activeOpacity={0.8}
            disabled={isDetecting}
          >
            <Text style={styles.audioIcon}>🔊</Text>
          </TouchableOpacity>
        </View>

        {/* Controls */}
        <View style={styles.controlsRow}>
          <TouchableOpacity
            style={[styles.detectButton, isDetecting ? styles.detectButtonDisabled : null]}
            onPress={simulateDetect}
            activeOpacity={0.85}
            disabled={isDetecting}
          >
            <Text style={styles.detectButtonText}>{isDetecting ? 'Detecting...' : 'Detect Now'}</Text>
          </TouchableOpacity>

          {/* small play again button (visual) — kept for parity, will replay current detection */}
          <TouchableOpacity
            style={[styles.smallPlay, isDetecting ? styles.smallPlayDisabled : null]}
            onPress={replayDetected}
            disabled={isDetecting}
          >
            <Text style={styles.playTriangle}>▶</Text>
          </TouchableOpacity>
        </View>

        {/* Capture Again control: shown after at least one detection and when not currently detecting */}
        {detected !== 'No object detected' && !isDetecting && (
          <TouchableOpacity style={styles.captureAgain} onPress={captureAgain} activeOpacity={0.85}>
            <Text style={styles.captureAgainText}>Capture Again</Text>
          </TouchableOpacity>
        )}

        {/* Notes / accessibility */}
        <View style={styles.noteBox}>
          <Text style={styles.noteTitle}>How to integrate real detection</Text>
          <Text style={styles.noteText}>
            Replace the camera placeholder with react-native-camera or VisionCamera and run your ML model
            (on-device or remote). Call setDetected(name) and speak(name) when an object is identified.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const PADDING = 24;
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  headerRow: {
    height: 64,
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
    alignItems: 'center',
  },
  cameraWrap: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 18,
  },
  camera: {
    width: '100%',
    height: CAMERA_HEIGHT,
    borderRadius: 12,
    backgroundColor: '#000',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cameraHint: {
    position: 'absolute',
    top: 14,
    color: '#fff',
    fontWeight: '700',
  },
  cameraHintSmall: {
    position: 'absolute',
    top: 36,
    color: '#fff',
    fontSize: 12,
  },
  crosshairHorizontal: {
    position: 'absolute',
    height: 2,
    width: '60%',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 2,
  },
  crosshairVertical: {
    position: 'absolute',
    width: 2,
    height: '60%',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 2,
  },
  cornerTopLeft: {
    position: 'absolute',
    left: 12,
    top: 12,
    width: 28,
    height: 4,
    backgroundColor: '#2f7fe6',
    borderTopLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  cornerTopRight: {
    position: 'absolute',
    right: 12,
    top: 12,
    width: 28,
    height: 4,
    backgroundColor: '#2f7fe6',
    borderTopRightRadius: 6,
    borderBottomLeftRadius: 6,
  },
  cornerBottomLeft: {
    position: 'absolute',
    left: 12,
    bottom: 12,
    width: 28,
    height: 4,
    backgroundColor: '#2f7fe6',
    borderBottomLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  cornerBottomRight: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    width: 28,
    height: 4,
    backgroundColor: '#2f7fe6',
    borderBottomRightRadius: 6,
    borderTopLeftRadius: 6,
  },
  resultRow: {
    width: '100%',
    marginTop: 6,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  resultLabel: {
    fontSize: 16,
    color: '#2b2b2b',
    fontWeight: '700',
    marginRight: 12,
  },
  resultPill: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    elevation: 2,
  },
  resultText: {
    fontSize: 15,
    color: '#3d4952',
    fontWeight: '600',
  },
  audioButton: {
    marginLeft: 12,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ffd86b',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  audioIcon: {
    fontSize: 18,
  },
  controlsRow: {
    marginTop: 6,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detectButton: {
    flex: 1,
    backgroundColor: '#ff8369',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 10,
    shadowColor: '#ff8369',
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 4,
  },
  detectButtonDisabled: {
    opacity: 0.6,
  },
  detectButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  smallPlay: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#ff7b4f',
    justifyContent: 'center',
    alignItems: 'center',
  },
  smallPlayDisabled: {
    opacity: 0.6,
  },
  playTriangle: {
    color: '#fff',
    fontWeight: '700',
  },
  captureAgain: {
    marginTop: 12,
    width: '100%',
    backgroundColor: '#2f7fe6',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#2f7fe6',
    shadowOpacity: 0.16,
    shadowRadius: 10,
    elevation: 4,
  },
  captureAgainText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  noteBox: {
    marginTop: 18,
    width: '100%',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    elevation: 2,
  },
  noteTitle: {
    fontWeight: '800',
    marginBottom: 6,
    color: '#2b2b2b',
  },
  noteText: {
    color: '#58636b',
    lineHeight: 20,
  },
});