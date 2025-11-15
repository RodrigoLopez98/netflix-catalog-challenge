// src/components/ShowCard.tsx
// ========================================
// COMPONENTE: Tarjeta compacta para un show dentro del carrusel
// INTERACCION: Propaga `onPress` hacia navegación con el ID del show
// RENDER: Imagen, título y breve sinopsis
// ========================================
import React, { memo } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ShowWithEpisodes } from '../types/catalog';

type Props = {
  show: ShowWithEpisodes; // Datos completos del show (se aprovecha `poster_url` y `synopsis`)
  cardWidth: number; // Ancho dinámico del carrusel para asegurar alineación visual
  onPress: (showId: string) => void; // Callback que dispara la navegación al detalle
};

const ShowCardComponent: React.FC<Props> = ({ show, cardWidth, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.card, { width: cardWidth }]}
      onPress={() => onPress(show.id)}
      activeOpacity={0.85} // Sensación suave tipo Netflix al tocar
    >
      {/* Poster con relación de aspecto 2:3. Si no hay poster real, llega uno de fallback */}
      <Image source={{ uri: show.poster_url ?? undefined }} style={styles.poster} />
      <View style={styles.meta}>
        <Text style={styles.title} numberOfLines={2}>
          {show.title}
        </Text>
        {show.synopsis ? (
          <Text style={styles.synopsis} numberOfLines={2}>
            {show.synopsis}
          </Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

// `memo` evita re-render innecesario cuando el carrusel hace scroll
export const ShowCard = memo(ShowCardComponent);

// Estilos que replican tarjetas tipo Netflix con bordes suaves.
const styles = StyleSheet.create({
  card: {
    marginRight: 16, // Separación entre tarjetas para facilitar el swipe
  },
  poster: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: 12,
    backgroundColor: '#1f1f1f', // Fallback gris para carga tardía
  },
  meta: {
    marginTop: 8,
  },
  title: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  synopsis: {
    color: '#b5b5b5',
    fontSize: 12,
    marginTop: 2,
  },
});

