// app.config.ts
// ========================================
// CONFIG: Ajustes de Expo App Config y variables de Supabase
// PROPOSITO: Inyectar credenciales por defecto y exponerlas a Metro
// ========================================
import 'dotenv/config';
import type { ConfigContext, ExpoConfig } from 'expo/config';

const DEFAULT_SUPABASE_URL = 'https://hwpngywqxwiqavgpkdhe.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh3cG5neXdxeHdpcWF2Z3BrZGhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxNDU2NjksImV4cCI6MjA3ODcyMTY2OX0.Pjb-_1K1L5SSZWL4_LoeoGD5aTkjZKrxiOQiyVIR9_4';

export default ({ config }: ConfigContext): ExpoConfig => {
  // Se priorizan las variables del entorno del desarrollador; si faltan,
  // se aplican valores por defecto para mantener el reto reproducible.
  const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? DEFAULT_SUPABASE_URL;
  const supabaseAnonKey =
    process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? DEFAULT_SUPABASE_ANON_KEY;

  // Estas asignaciones garantizan que Metro pueda resolver process.env en runtime.
  process.env.EXPO_PUBLIC_SUPABASE_URL = supabaseUrl;
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY = supabaseAnonKey;

  return {
    ...config,
    name: 'netflix-catalog-challenge',
    slug: 'netflix-catalog-challenge',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    newArchEnabled: true,
    splash: {
      image: './assets/splash-icon.png',
      resizeMode: 'contain',
      backgroundColor: '#ffffff',
    },
    ios: {
      supportsTablet: true,
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#ffffff',
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },
    web: {
      favicon: './assets/favicon.png',
    },
    extra: {
      ...config.extra,
      supabase: {
        url: supabaseUrl,
        anonKey: supabaseAnonKey,
      },
    },
  };
};

