// src/navigation/RootNavigator.tsx
// ========================================
// NAVEGADOR: Stack principal con Home y ShowDetail
// CONTROLA: Temas de encabezado, rutas iniciales y transiciones
// ========================================
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen } from '../screens/HomeScreen';
import { ShowDetailScreen } from '../screens/ShowDetailScreen';
import { RootStackParamList } from '../types/navigation';

const Stack = createStackNavigator<RootStackParamList>();

export const RootNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        // Paleta oscura consistente con Netflix
        headerStyle: { backgroundColor: '#000' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
        headerShadowVisible: false,
      }}
    >
      {/* Home Screen lista categorías y alimenta navegación */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'Inicio' }}
      />
      {/* ShowDetail muestra capítulos y metadatos */}
      <Stack.Screen
        name="ShowDetail"
        component={ShowDetailScreen}
        options={{ title: 'Detalle' }}
      />
    </Stack.Navigator>
  </NavigationContainer>
);

