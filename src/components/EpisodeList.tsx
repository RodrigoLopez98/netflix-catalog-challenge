// src/components/EpisodeList.tsx
// ========================================
// COMPONENTE: Lista estática de capítulos para la vista de detalle
// RENDER: `FlatList` sin scroll para evitar conflictos con el contenedor padre
// ========================================
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Episode } from '../types/catalog';

type Props = {
  episodes: Episode[]; // Colección ya ordenada desde Supabase
};

const EpisodeRow = ({ episode }: { episode: Episode }) => (
  <View style={styles.episodeRow}>
    <Text style={styles.episodeNumber}>
      {episode.episode_number ? `E${episode.episode_number}` : '-'}
    </Text>
    <View style={styles.episodeContent}>
      <Text style={styles.episodeTitle} numberOfLines={1}>
        {episode.title ?? 'Sin título'}
      </Text>
    </View>
  </View>
);

export const EpisodeList: React.FC<Props> = ({ episodes }) => (
  <FlatList
    data={episodes}
    keyExtractor={episode => episode.id} // Garantiza llaves estables usando el UUID de Supabase
    renderItem={({ item }) => <EpisodeRow episode={item} />}
    ItemSeparatorComponent={() => <View style={styles.separator} />} // Espaciado constante entre filas
    scrollEnabled={false} // Se delega el scroll al `ScrollView` padre del detalle
  />
);

// Estilos minimalistas para resaltar la jerarquía número + título.
const styles = StyleSheet.create({
  episodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  episodeNumber: {
    width: 48,
    color: '#b5b5b5',
    fontWeight: '600',
  },
  episodeContent: {
    flex: 1,
  },
  episodeTitle: {
    color: '#fff',
    fontSize: 15,
  },
  separator: {
    height: 12,
  },
});

