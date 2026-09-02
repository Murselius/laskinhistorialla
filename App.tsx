import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TextInput, FlatList } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Calculator from './Calculator';
import HistoryScreen from './History';
import type { RootStackParamList } from './types'
import History from './History';

export default function App() {

  const Stack = createNativeStackNavigator<RootStackParamList>();
  
  return (
    <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="Calculator" component={Calculator} />
            <Stack.Screen name="History" component={History} />
          </Stack.Navigator>
        </NavigationContainer>
      );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inner: {
    flexDirection: 'row',
    gap: 30,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: 30,
  },
  input: {
    fontWeight: 'bold',
    borderWidth: 1,
    width: 200,
    height: 50
  }, item: {
    gap: 10,
    alignItems: 'center',
  },
  itemText: {
    fontSize: 16,
  }
});
