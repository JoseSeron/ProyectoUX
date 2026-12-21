import { MOCK_CATALOGO, MOCK_PELICULAS } from "../data/mockMovies";

export const API_BASE_URL = ""; // pongan la URL pública

export const USAR_MOCK = true; // esta variable es para las pruebas
// CAMBIEN ESTA VARIABLE CUANDO CONECTEN EL BACKEND

const TMDB_IMG_POSTER = "https://image.tmdb.org/t/p/w500";
const TMDB_IMG_BACKDROP = "https://image.tmdb.org/t/p/w780";

function resolverImagen(valor, baseUrl) {
  if (!valor) return null;
  if (valor.startsWith("http")) return valor;
  return `${baseUrl}${valor}`;
}

// Normaliza la respuesta del backend ya venga en formato TMDB crudo o mapeado
export function normalizarPelicula(raw) {
  if (!raw) return null;

  const generosRaw = raw.generos ?? raw.genres ?? [];
  const generos = generosRaw
    .map((g) => (typeof g === "string" ? g : g.name))
    .filter(Boolean);

  // Extrae galería desde formatos comunes (array de strings o raw.images.backdrops)
  let galeriaRaw = raw.galeria ?? raw.images ?? [];
  if (!Array.isArray(galeriaRaw) && galeriaRaw.backdrops) {
    galeriaRaw = galeriaRaw.backdrops.map((img) => img.file_path);
  }
  const galeria = galeriaRaw
    .map((img) =>
      resolverImagen(
        typeof img === "string" ? img : (img.file_path ?? img.url),
        TMDB_IMG_BACKDROP,
      ),
    )
    .filter(Boolean);

  // Extrae clave de YouTube del tráiler
  let trailerKey = raw.trailerKey ?? raw.trailer_key ?? null;
  if (!trailerKey && Array.isArray(raw.videos?.results)) {
    const trailer =
      raw.videos.results.find(
        (v) => v.site === "YouTube" && v.type === "Trailer",
      ) ?? raw.videos.results.find((v) => v.site === "YouTube");
    trailerKey = trailer?.key ?? null;
  }

  return {
    id: raw.id ?? raw.movieId,
    titulo: raw.titulo ?? raw.title ?? "Sin título",
    puntuacion: Number(raw.puntuacion ?? raw.vote_average ?? raw.rating ?? 0),
    sinopsis:
      raw.sinopsis ??
      raw.descripcion ??
      raw.overview ??
      "Sin descripción disponible.",
    fechaEstreno: raw.fechaEstreno ?? raw.release_date ?? "",
    duracion: raw.duracion ?? raw.runtime ?? null,
    generos,
    poster: resolverImagen(raw.poster ?? raw.poster_path, TMDB_IMG_POSTER),
    backdrop: resolverImagen(
      raw.backdrop ?? raw.backdrop_path ?? raw.poster ?? raw.poster_path,
      TMDB_IMG_BACKDROP,
    ),
    trailerKey,
    trailerUrl:
      raw.trailerUrl ??
      raw.trailer_url ??
      (trailerKey ? `https://www.youtube.com/watch?v=${trailerKey}` : null),
    galeria,
  };
}

async function pedirJson(ruta) {
  const res = await fetch(`${API_BASE_URL}${ruta}`);
  if (!res.ok) throw new Error(`Error HTTP ${res.status} en ${ruta}`);
  return res.json();
}

function extraerLista(data) {
  const lista = Array.isArray(data)
    ? data
    : (data?.results ?? data?.movies ?? []);
  return lista.map(normalizarPelicula);
}

export async function obtenerCatalogoInicio() {
  if (USAR_MOCK) return MOCK_CATALOGO;

  const [nowPlaying, upcoming, topRated] = await Promise.all([
    pedirJson("/movies/now-playing").then(extraerLista),
    pedirJson("/movies/upcoming").then(extraerLista),
    pedirJson("/movies/top-rated").then(extraerLista),
  ]);

  return { nowPlaying, upcoming, topRated };
}

export async function obtenerDetallePelicula(movieId) {
  if (USAR_MOCK) {
    return (
      MOCK_PELICULAS.find((p) => String(p.id) === String(movieId)) ??
      MOCK_PELICULAS[0]
    );
  }

  const data = await pedirJson(`/movies/${movieId}`);
  return normalizarPelicula(data);
}
