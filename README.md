# Reto Técnico: Catálogo de Contenido (Estilo Netflix)

## Objetivo

Construir una app React Native que muestre un catálogo de shows con categorías en carruseles horizontales y una pantalla de detalle con capítulos. Evalúa aprendizaje rápido, uso de hooks, integración con Supabase y navegación.

---

## Habilidades demostradas

- **Dominio de React Native + hooks**: manejo coordinado de `useState`, `useEffect`, `useMemo` y `useCallback` para cargar, refrescar y memorizar datos evitando renders innecesarios.
- **Navegación declarativa**: configuración de un stack basado en `@react-navigation/stack`, con theming oscuro, tipado estricto (`RootStackParamList`) y transición fluida entre Home y Detalle.
- **Integración con Supabase**: consumo tipado de Postgres usando políticas RLS públicas (`anon`), normalización de relaciones (`categories → shows → episodes`) y generación de posters de respaldo.
- **Experiencia de usuario**: carruseles horizontales inspirados en Netflix, estados de carga/errores explícitos, pull-to-refresh y lista de capítulos integrada en la vista de detalle sin conflictos de scroll.
- **Buenas prácticas de documentación y comentarios**: cada archivo describe propósito, entrada/salida y decisiones técnicas para facilitar la evaluación del código.

> **Tiempo invertido**: 3–4 horas efectivas, combinando análisis de requerimientos, implementación y pruebas rápidas con apoyo de Cursor/Copilot (toda la lógica fue entendida y validada manualmente).

---

## Requisitos funcionales

### 1. Home (Catálogo)

- Consulta Supabase, ordena categorías alfabéticamente y descarta carruseles vacíos via `useMemo`.
- Cada categoría muestra un carrusel horizontal de posters con título y sinopsis resumida usando `CategoryCarousel` + `ShowCard`.
- El layout vertical se adapta a pantallas pequeñas ajustando paddings y tipografías (`useWindowDimensions`).
- Pull-to-refresh reutiliza la misma consulta remota garantizando consistencia.

### 2. Detalle de Show

- Al pulsar un poster, la navegación envía `showId` y se monta `ShowDetailScreen`.
- La pantalla despliega poster hero, títulos en tipografía bold, sinopsis y una lista enumerada de capítulos.
- `EpisodeList` usa `FlatList` sin scroll propio, evitando choques con el `ScrollView` padre.
- Estados de carga y error permiten reintento inmediato si la red falla.

---

## Requisitos técnicos

| Requisito                  | Implementación real |
|---------------------------|---------------------|
| React Native + TypeScript | Expo 54 + TS 5.9 |
| Navegación                | `@react-navigation/stack` tipado con `RootStackParamList` |
| Carruseles                | `FlatList` horizontal con `snapToInterval` y `decelerationRate="fast"` |
| Listas                    | `FlatList` para episodios, claves estables y separadores |
| Estado                    | Hooks nativos (`useState`, `useEffect`, `useMemo`, `useCallback`) |
| Datos                     | Supabase JS v2 con RLS pública y fallback de posters (`picsum.photos`) |
| Ejecución                 | `expo start` (soporte para Android, iOS y Web) |

---

## Arquitectura del proyecto

- **Shell Expo** (`App.tsx`, `index.ts`):
  - Registra `react-native-gesture-handler`, provee `SafeAreaProvider` y fija `StatusBar` oscuro.
  - Inyecta el `RootNavigator` como única salida del árbol de navegación.
- **Navegación** (`src/navigation/RootNavigator.tsx`):
  - Define un stack de dos pantallas (`Home`, `ShowDetail`) con estilos globales.
  - Reutiliza `NavigationContainer` único para preservar estado entre pestañas.
- **Pantallas**:
  - `HomeScreen.tsx`: coordina carga inicial, refresco, render condicional de errores y composición de carruseles.
  - `ShowDetailScreen.tsx`: obtiene un show puntual y muestra episodios dentro de la misma pantalla.
- **Componentes reutilizables**:
  - `CategoryCarousel.tsx`: recibe `CategoryWithShows`, calcula `CARD_WIDTH` desde `Dimensions` y permite scroll horizontal suave.
  - `ShowCard.tsx`: componente memoizado con `TouchableOpacity` + poster 2:3 y textos truncados.
  - `EpisodeList.tsx`: `FlatList` sin scroll, separadores consistentes y numeración `E{episode_number}`.
- **Servicios y dominio**:
  - `supabaseClient.ts`: instancia única leyendo `EXPO_PUBLIC_SUPABASE_URL/ANON_KEY`, sin sesión persistente.
  - `catalogService.ts`: dos funciones (`fetchCategoriesWithShows`, `fetchShowDetail`) que tipan las respuestas, aplican fallback de posters y centralizan el manejo de errores.
  - `src/types`: contratos para entidades (Category, Show, Episode), respuestas (`ApiResponse`) y navegación.
- **Seguridad y datos**:
  - Supabase expone tablas `categories`, `shows`, `episodes` con RLS “read-only” para el rol `anon`.
  - Los assets de posters se sirven desde Storage o se reemplazan por `picsum.photos` manteniendo consistencia visual.

```
src/
├─ components/
│  ├─ CategoryCarousel.tsx
│  ├─ EpisodeList.tsx
│  └─ ShowCard.tsx
├─ navigation/
│  └─ RootNavigator.tsx
├─ screens/
│  ├─ HomeScreen.tsx
│  └─ ShowDetailScreen.tsx
├─ services/
│  ├─ catalogService.ts
│  └─ supabaseClient.ts
└─ types/
   ├─ catalog.ts
   └─ navigation.ts
```

---

## Decisiones técnicas destacadas

- **Fallback visual inmediato**: todos los shows garantizan poster usando `withFallbackPoster`, evitando layouts rotos mientras se suben assets reales.
- **Memoización dirigida**: estilos y colecciones derivadas (`visibleCategories`, `contentStyle`) se recalculan solo cuando cambian sus dependencias, manteniendo scroll fluido incluso con catálogos grandes.
- **Errores trazables**: cada servicio captura excepciones, loggea en consola y propaga mensajes amigables a la UI.
- **Comentariado pedagógico**: cada archivo inicia con un bloque descriptivo que facilita la revisión del código y muestra el razonamiento detrás de cada decisión.

---

## Cómo ejecutar el proyecto

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/netflix-catalog-challenge.git
cd netflix-catalog-challenge

# 2. Instalar dependencias del proyecto
npm install

# 3. Configurar Supabase (variables públicas)
echo "EXPO_PUBLIC_SUPABASE_URL=https://xxx.supabase.co" >> .env
echo "EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key" >> .env
# o edita `app.config.ts` / `src/services/supabaseClient.ts`

# 4. Iniciar el proyecto
npm start
# (equivalente a `expo start`, también puedes usar `expo start --android` / `--ios` / `--web`)
```

- Si necesitas reinstalar librerías nativas recomendadas por Expo, ejecuta `npx expo install` con los paquetes listados en `package.json`.
- Verifica que las tablas `categories`, `shows` y `episodes` tengan datos seed y que las políticas RLS permitan `select` al rol `anon`.
- Para debugging web, ejecuta `expo start --web` (los componentes están preparados para RN Web 0.21).

---

## Funciones SQL implementadas

El backend en Supabase se compone de tres tablas y una vista que agiliza la carga inicial:

```sql
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null
);

create table public.shows (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  synopsis text,
  poster_url text,
  category_id uuid references public.categories(id) on delete cascade
);

create table public.episodes (
  id uuid primary key default gen_random_uuid(),
  show_id uuid references public.shows(id) on delete cascade,
  episode_number int,
  title text
);

create view public.catalog_with_shows as
select
  c.id as category_id,
  c.name as category_name,
  jsonb_agg(
    jsonb_build_object(
      'id', s.id,
      'title', s.title,
      'synopsis', s.synopsis,
      'poster_url', s.poster_url
    )
  order by s.title) as shows
from public.categories c
left join public.shows s on s.category_id = c.id
group by c.id, c.name;
```

- Todas las tablas tienen políticas RLS de solo lectura para el rol `anon`.
- La vista `catalog_with_shows` alimenta `fetchCategoriesWithShows`, mientras que `fetchShowDetail` consulta directamente `shows`/`episodes` para mantener datos consistentes.

---

## Prompts usados en IA

| Momento | Objetivo | Prompt resumido |
|---------|----------|-----------------|
| Kick-off | Alinear expectativas | “Resume los requisitos del reto Netflix catalog y confirma entregables.” |
| Desarrollo | Generar proyecto base | “Crea un proyecto Expo + TypeScript con estructura src/components, src/screens, src/services, src/navigation, src/types.” |
| Desarrollo | Implementar carruseles | “Convierte la lista de categorías en un FlatList vertical; cada categoría usa FlatList horizontal con snapToInterval, pagingEnabled y ShowCard reutilizable.” |
| Desarrollo | Navegación y detalle | “Configura @react-navigation/stack con HomeScreen y ShowDetailScreen; al tocar un show navega pasando el ID y carga show + episodes con Supabase.” |
| Desarrollo | Integración Supabase | “Crea supabase.ts con cliente, fetchCategoriesWithShows() usando select('*, shows(*)') y fetchShowWithEpisodes(id) con join a episodes.” |
| Desarrollo | Tipado y hooks | “Añade useState, useEffect, useMemo y useCallback en HomeScreen y ShowDetailScreen; optimiza renders con useMemo en listas.” |
| Documentación | Comentar código | “Documenta cada archivo con // path en primera línea y comentarios en español sobre componentes, hooks, estilos y lógica.” |
| Documentación | Completar README | “Genera README.md profesional con: cómo correr, SQL, decisiones técnicas (1–2 párrafos), prompts usados y próximos pasos.” |

Todos los outputs generados por IA fueron revisados y adaptados manualmente para asegurar coherencia con el stack y las buenas prácticas del proyecto.

---

## Qué haría a continuación con más tiempo

- Implementar búsqueda global, filtro por estado (“Continuar viendo”) y preferidos.
- Añadir persistencia offline con `expo-sqlite` + sincronización incremental.
- Incluir trailers y assets almacenados en Supabase Storage con carga progresiva.
- Agregar skeleton loaders en Home y Detalle para mejorar la percepción de carga.
- Profundizar en microinteracciones de UI (animaciones de enfoque y estados hover) para reforzar la sensación premium.

