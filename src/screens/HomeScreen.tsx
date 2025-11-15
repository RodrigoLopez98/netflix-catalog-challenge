// src/screens/HomeScreen.tsx
// ========================================
// PANTALLA: Home (Catálogo)
// MUESTRA: Categorías con carruseles horizontales de shows
// NAVEGA: Abre `ShowDetailScreen` al seleccionar un show
// DATOS: Consume Supabase vía `fetchCategoriesWithShows`
// ========================================
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { fetchCategoriesWithShows } from '../services/catalogService';
import { CategoryWithShows } from '../types/catalog';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  // Estado con las categorías enriquecidas desde Supabase
  const [categories, setCategories] = useState<CategoryWithShows[]>([]);
  // Flags para gestionar el ciclo de carga y UX
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // Dimensiones del dispositivo para ajustar tipografía y paddings
  const { height } = useWindowDimensions();
  const isSmallScreen = height < 700;

  // Obtiene categorías una sola vez y lo reutiliza en refresh
  const loadCategories = useCallback(async () => {
    const { data, error: fetchError } = await fetchCategoriesWithShows();
    setError(fetchError);
    if (data) {
      setCategories(data);
    }
  }, []);

  // useEffect inicial: actúa como bootstrap del feed
  useEffect(() => {
    const bootstrap = async () => {
      setLoading(true);
      await loadCategories();
      setLoading(false);
    };
    bootstrap();
  }, [loadCategories]);

  // Pull-to-refresh reutiliza la misma consulta para consistencia
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadCategories();
    setRefreshing(false);
  }, [loadCategories]);

  // Memoriza solamente categorías con contenido para no renderizar carruseles vacíos
  const visibleCategories = useMemo(
    () => categories.filter(category => category.shows.length > 0),
    [categories]
  );

  // Enviar a ShowDetail con el ID del show seleccionado
  const handleSelectShow = useCallback(
    (showId: string) => {
      navigation.navigate('ShowDetail', { showId });
    },
    [navigation]
  );

  // Memoriza estilos combinados dependientes de altura para minimizar renders
  const contentStyle = useMemo(
    () => [styles.content, { minHeight: height + 48 }, isSmallScreen && styles.contentCompact],
    [height, isSmallScreen]
  );

  const heroTitleStyle = useMemo(
    () => [styles.heroTitle, isSmallScreen && styles.heroTitleCompact],
    [isSmallScreen]
  );

  const subtitleStyle = useMemo(
    () => [styles.subtitle, isSmallScreen && styles.subtitleCompact],
    [isSmallScreen]
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#e50914" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.retry} onPress={loadCategories}>
          Reintentar
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Estructura principal: ScrollView con pull-to-refresh y carruseles horizontales dentro */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={contentStyle}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />
        }
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={heroTitleStyle}>Catálogo Netflix</Text>
          <Text style={subtitleStyle}>Explora categorías con carruseles al estilo Netflix</Text>
        </View>
        {visibleCategories.length ? (
          visibleCategories.map(category => (
            <CategoryCarousel
              key={category.id}
              category={category}
              onSelectShow={handleSelectShow}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>Sin contenido disponible.</Text>
          </View>
        )}
        <View style={styles.footerSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

// Estilos creados una vez: mantienen la estética Netflix (fondo oscuro y tipografías bold)
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000', // Paleta oscura consistente en toda la app
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: 32,
    flexGrow: 1,
  },
  contentCompact: {
    paddingBottom: 48,
    paddingHorizontal: 12, // Más padding lateral en pantallas pequeñas
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  heroTitleCompact: {
    fontSize: 24,
  },
  subtitle: {
    color: '#b5b5b5',
    marginTop: 8,
  },
  subtitleCompact: {
    fontSize: 13,
  },
  emptyState: {
    padding: 24,
    alignItems: 'center',
  },
  emptyStateText: {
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
    fontSize: 16,
    marginBottom: 8,
  },
  retry: {
    color: '#e50914',
    fontWeight: '700',
  },
  footerSpacer: {
    height: 32, // Espacio adicional al final para que el último carrusel respire
  },
});

