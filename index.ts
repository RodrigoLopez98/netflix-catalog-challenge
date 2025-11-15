// index.ts
// ========================================
// ENTRADA: Vincula `App` con el registro nativo de Expo
// CONTEXTO: Permite ejecutar en Expo Go o compilaciones nativas sin cambios
// ========================================
import { registerRootComponent } from 'expo';

import App from './App';

// `registerRootComponent` trabaja sobre AppRegistry y maneja el bootstrap multiplataforma.
registerRootComponent(App);
