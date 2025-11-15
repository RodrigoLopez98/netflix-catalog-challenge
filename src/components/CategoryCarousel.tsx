// src/components/CategoryCarousel.tsx
// ========================================
// COMPONENTE: Carrusel horizontal estilo Netflix por categoría
// ENTRADAS: `CategoryWithShows` con sus shows y callback de selección
// TECNICO: Implementado con `FlatList` horizontal y `snapToInterval`
// ========================================
import React, { useCallback, useMemo } from 'react';
import { Dimensions, FlatList, StyleSheet, Text, View } from 'react-native';
import { CategoryWithShows, ShowWithEpisodes } from '../types/catalog';
import { ShowCard } from './ShowCard';

const SCREEN_WIDTH = Dimensions.get('window').width;
const HORIZONTAL_MARGIN = 24;
const CARD_WIDTH = SCREEN_WIDTH * 0.4;
const ITEM_SPACING = HORIZONTAL_MARGIN / 2;
const SNAP_INTERVAL = CARD_WIDTH + ITEM_SPACING;

type Props = {
  category: CategoryWithShows; // Incluye lista de shows ya hidratados desde Supabase
  onSelectShow: (showId: string) => void; // Callback hacia Home para navegar a ShowDetail
};

export const CategoryCarousel: React.FC<Props> = ({ category, onSelectShow }) => {
  const renderItem = useCallback(
    ({ item }: { item: ShowWithEpisodes }) => (
      <ShowCard show={item} onPress={onSelectShow} cardWidth={CARD_WIDTH} />
    ),
    [onSelectShow]
  );

  const keyExtractor = useCallback((item: ShowWithEpisodes) => item.id, []);

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: SNAP_INTERVAL,
      offset: SNAP_INTERVAL * index,
      index,
    }),
    []
  );

  const contentContainerStyle = useMemo(
    () => [styles.carouselContent, { paddingHorizontal: ITEM_SPACING }],
    []
  );

  return (
    <View style={styles.section}>
      <Text style={styles.title}>{category.name}</Text>
      <FlatList
        horizontal
        data={category.shows}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={contentContainerStyle}
        showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ width: ITEM_SPACING }} />}
        snapToInterval={SNAP_INTERVAL}
        decelerationRate="fast"
        snapToAlignment="start"
        disableIntervalMomentum
        getItemLayout={getItemLayout}
        nestedScrollEnabled
      />
    </View>
  );
};

// Estilos alinean el carrusel con el margen global de la pantalla.
const styles = StyleSheet.create({
  section: {
    marginBottom: 32,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
    paddingHorizontal: HORIZONTAL_MARGIN / 2,
  },
  carouselContent: {
    paddingVertical: 4,
  },
});

