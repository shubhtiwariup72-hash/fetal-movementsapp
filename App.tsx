import { NavigationContainer } from '@react-navigation/native';
import * as React from 'react';
import { RootStack } from './src/navigation/RootStack';
import Toast from 'react-native-toast-message';

export default function App() {
  return (
    <NavigationContainer>
      <RootStack />
      <Toast />
    </NavigationContainer>
  );
}