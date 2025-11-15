// src/services/catalogService.ts
// ========================================
// SERVICIO: Consultas a Supabase para categorías, shows y episodios
// MANEJA: Normalización de datos y fallbacks visuales
// ========================================
import { supabase } from './supabaseClient';
import {
  ApiResponse,
  CategoryWithShows,
  ShowWithEpisodes,
} from '../types/catalog';

const FALLBACK_POSTER_SIZE = {
  width: 400,
  height: 600,
};

// Añade un poster fake (Picsum) cuando el registro carece de imagen real.
const withFallbackPoster = <T extends { id: string; poster_url: string | null }>(
  item: T
): T => ({
  ...item,
  poster_url:
    item.poster_url ??
    `https://picsum.photos/seed/${item.id}/${FALLBACK_POSTER_SIZE.width}/${FALLBACK_POSTER_SIZE.height}`,
});

// Obtiene todas las categorías con sus shows y episodios asociados para poblar Home.
export const fetchCategoriesWithShows = async (): Promise<
  ApiResponse<CategoryWithShows[]>
> => {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select(
        `
        id,
        name,
        shows:shows (
          id,
          title,
          synopsis,
          poster_url,
          category_id,
          episodes:episodes (
            id,
            show_id,
            episode_number,
            title
          )
        )
      `
      )
      .order('name', { ascending: true }) // Categorías alfabetizadas
      .order('title', { ascending: true, foreignTable: 'shows' }) // Shows ordenados dentro de cada categoría
      .returns<CategoryWithShows[]>();

    if (error) {
      throw error;
    }

    const formatted =
      data?.map(category => ({
        ...category,
        shows: (category.shows ?? []).map(show => ({
          ...withFallbackPoster(show),
          episodes: show.episodes ?? [],
        })),
      })) ?? [];

    return { data: formatted, error: null };
  } catch (err) {
    console.error('fetchCategoriesWithShows error', err);
    return {
      data: null,
      error: err instanceof Error ? err.message : 'Unknown error',
    };
  }
};

// Trae el detalle de un show individual con sus episodios, usado en ShowDetailScreen.
export const fetchShowDetail = async (
  showId: string
): Promise<ApiResponse<ShowWithEpisodes>> => {
  try {
    const { data, error } = await supabase
      .from('shows')
      .select(
        `
        id,
        title,
        synopsis,
        poster_url,
        category_id,
        episodes:episodes (
          id,
          show_id,
          episode_number,
          title
        )
      `
      )
      .eq('id', showId)
      .single();

    if (error) {
      throw error;
    }

    return {
      data: {
        ...withFallbackPoster(data),
        episodes: data.episodes ?? [],
      },
      error: null,
    };
  } catch (err) {
    console.error('fetchShowDetail error', err);
    return {
      data: null,
      error: err instanceof Error ? err.message : 'Unknown error',
    };
  }
};

