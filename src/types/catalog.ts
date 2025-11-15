// src/types/catalog.ts
// ========================================
// TIPOS: Modelos compartidos entre pantallas y servicios
// ========================================
export type Category = {
  id: string;
  name: string;
};

export type Show = {
  id: string;
  title: string;
  synopsis: string | null;
  poster_url: string | null;
  category_id: string | null;
};

export type Episode = {
  id: string;
  show_id: string;
  episode_number: number | null;
  title: string | null;
};

export type ShowWithEpisodes = Show & {
  episodes: Episode[];
};

export type CategoryWithShows = Category & {
  shows: ShowWithEpisodes[];
};

export type ApiResponse<T> = {
  data: T | null;
  error: string | null;
};

