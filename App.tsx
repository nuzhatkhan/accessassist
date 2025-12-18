import React, { useState } from 'react';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import TextToAudioScreen from './src/screens/TextToAudioScreen';
import SpeechToTextScreen from './src/screens/SpeechToTextScreen';
import ObjectDetection from './src/screens/ObjectDetection';
import SignLang from './src/screens/SignLang';
import { Alert } from 'react-native';

/**
 * Simple screen manager (no react-navigation).
 * Flow: Welcome -> Home -> TextToAudio / SpeechToText / ObjectDetection / SignLang
 */
export default function App() {
  const [screen, setScreen] = useState<
    'Welcome' | 'Home' | 'TextToAudio' | 'SpeechToText' | 'ObjectDetection' | 'SignLang'
  >('Welcome');

  return screen === 'Welcome' ? (
    <WelcomeScreen
      onGetStarted={() => setScreen('Home')}
      onHelp={() =>
        Alert.alert(
          'Help',
          'This app helps with text and image recognition and provides AI-powered features. Tap Get Started to continue.',
          [{ text: 'OK' }]
        )
      }
    />
  ) : screen === 'Home' ? (
    <HomeScreen
      onOpenTextToAudio={() => setScreen('TextToAudio')}
      onOpenSpeechToText={() => setScreen('SpeechToText')}
      onOpenObjectDetection={() => setScreen('ObjectDetection')}
      onOpenSignLang={() => setScreen('SignLang')}
    />
  ) : screen === 'TextToAudio' ? (
    <TextToAudioScreen onBack={() => setScreen('Home')} />
  ) : screen === 'SpeechToText' ? (
    <SpeechToTextScreen onBack={() => setScreen('Home')} />
  ) : screen === 'ObjectDetection' ? (
    <ObjectDetection onBack={() => setScreen('Home')} />
  ) : (
    <SignLang
      onBack={() => setScreen('Home')}
      onOpenSignToText={() => setScreen('SpeechToText')}
      onOpenTextToSign={() => setScreen('TextToAudio')}
    />
  );
}