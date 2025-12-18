import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import VisualToVoiceScreen from '../screens/VisualToVoiceScreen';
import SpeechToTextScreen from '../screens/SpeechToTextScreen';
import TextToAudioScreen from '../screens/TextToAudioScreen';

const Stack = createStackNavigator();

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="VisualToVoice" component={VisualToVoiceScreen} options={{ title: 'Visual To Voice' }} />
      <Stack.Screen name="SpeechToText" component={SpeechToTextScreen} options={{ title: 'Speech To Text' }} />
      <Stack.Screen name="TextToAudio" component={TextToAudioScreen} options={{ title: 'Text To Audio' }} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
