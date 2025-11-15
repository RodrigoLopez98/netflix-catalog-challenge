// src/types/navigation.ts
// ========================================
// TIPADO: Paràmetros esperados por cada pantalla del stack
// ========================================
export type RootStackParamList = {
  Home: undefined;
  ShowDetail: {
    showId: string; // Se usa para buscar el detalle del show en Supabase
  };
};

