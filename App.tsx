// App.tsx
// ========================================
// ENTRADA: Arranque de la app Expo/React Native
// CONTIENE: Proveedores globales de gestos, áreas seguras y status bar
// NAVEGA: Muestra el `RootNavigator` con el stack principal
// ========================================
import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  // Este componente envuelve toda la jerarquía para habilitar gestos nativos,
  // respetar las zonas seguras de iOS/Android y fijar la barra de estado.
  return (
    // `GestureHandlerRootView` debe ser el contenedor raíz cuando se usan
    // navegadores de gestos; se asegura de capturar los gestos correctamente.
    <GestureHandlerRootView style={{ flex: 1, overflow: 'scroll' }}>
      <SafeAreaProvider>
        {/* `StatusBar` mantiene el branding oscuro característico de Netflix */}
        <StatusBar barStyle="light-content" backgroundColor="#000" animated />
        {/* `RootNavigator` centraliza todas las pantallas del reto */}
        <RootNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
