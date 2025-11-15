// src/screens/ShowDetailScreen.tsx
// ========================================
// PANTALLA: Detalle de show
// MUESTRA: Poster, sinopsis y lista de capítulos
// DATOS: Obtiene un show por ID desde Supabase
// ========================================
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { EpisodeList } from '../components/EpisodeList';
import { fetchShowDetail } from '../services/catalogService';
import { ShowWithEpisodes } from '../types/catalog';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'ShowDetail'>;

export const ShowDetailScreen: React.FC<Props> = ({ route }) => {
  const { showId } = route.params;
  const [show, setShow] = useState<ShowWithEpisodes | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { height } = useWindowDimensions();
  const isSmallScreen = height < 700;

  // Carga remota del show y captura de errores.
  const loadShowDetail = useCallback(async () => {
    const { data, error: fetchError } = await fetchShowDetail(showId);
    setError(fetchError);
    if (data) {
      setShow(data);
    }
  }, [showId]);

  // useEffect inicial que dispara la consulta al montar la vista.
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      await loadShowDetail();
      setLoading(false);
    };
    load();
  }, [loadShowDetail]);

  const posterUri = useMemo(() => show?.poster_url ?? undefined, [show?.poster_url]);

  const contentStyle = useMemo(
    () => [
      styles.content,
      { minHeight: height + 48 },
      isSmallScreen && styles.contentCompact,
    ],
    [height, isSmallScreen]
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#e50914" />
      </SafeAreaView>
    );
  }

  if (error || !show) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.errorText}>{error ?? 'No se encontró el show.'}</Text>
        <Text style={styles.retry} onPress={loadShowDetail}>
          Reintentar
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={contentStyle}
        showsVerticalScrollIndicator={false}
      >
        {/* Poster hero en la parte superior */}
        <Image source={{ uri: posterUri }} style={styles.poster} />
        <Text style={styles.title}>{show.title}</Text>
        {show.synopsis ? (
          <Text style={styles.synopsis}>{show.synopsis}</Text>
        ) : null}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Capítulos</Text>
          <Text style={styles.sectionCount}>{show.episodes.length}</Text>
        </View>
        <EpisodeList episodes={show.episodes} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingBottom: 48,
    gap: 16, // Espaciado uniforme entre bloques
  },
  contentCompact: {
    paddingHorizontal: 16,
    gap: 12,
  },
  poster: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: 16,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
  },
  synopsis: {
    color: '#b5b5b5',
    fontSize: 15,
    lineHeight: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  sectionCount: {
    color: '#b5b5b5',
  },
  center: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    color: '#fff',
    marginBottom: 8,
  },
  retry: {
    color: '#e50914',
    fontWeight: '700',
  },
});
