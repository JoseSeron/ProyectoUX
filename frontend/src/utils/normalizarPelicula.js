const TMDB_IMG_POSTER = "https://image.tmdb.org/t/p/w500";
const TMDB_IMG_BACKDROP = "https://image.tmdb.org/t/p/w780";

const ETIQUETAS_CATEGORIA = {
  nowPlaying: "Now Playing",
  now_playing: "Now Playing",
  upcoming: "Upcoming",
  topRated: "Top Rated",
  top_rated: "Top Rated",
  popular: "Popular",
  trending: "Trending",
};

function resolverImagen(valor, baseUrl) {
  if (!valor || typeof valor !== "string") return null;
  if (valor.startsWith("http")) return valor;
  return `${baseUrl}${valor.startsWith("/") ? valor : `/${valor}`}`;
}

function formatearTituloCategoria(clave) {
  if (ETIQUETAS_CATEGORIA[clave]) return ETIQUETAS_CATEGORIA[clave];
  return clave
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (l) => l.toUpperCase());
}

function extraerTrailer(base) {
  const esUrlValida = (u) =>
    typeof u === "string" && u.startsWith("http") && !u.includes("{");

  let trailerUrl = esUrlValida(base.trailerUrl)
    ? base.trailerUrl
    : esUrlValida(base.trailer_url)
      ? base.trailer_url
      : null;
  let trailerKey = base.trailerKey ?? base.trailer_key ?? null;

  if (typeof base.trailer === "string") {
    if (base.trailer.startsWith("http")) trailerUrl = base.trailer;
    else trailerKey = base.trailer;
  } else if (base.trailer && typeof base.trailer === "object") {
    trailerUrl = trailerUrl ?? base.trailer.url ?? null;
    trailerKey = trailerKey ?? base.trailer.key ?? null;
  }

  const listaVideos = base.videos?.results ?? base.videos ?? base.trailers;
  if (!trailerKey && !trailerUrl && Array.isArray(listaVideos)) {
    const encontrado =
      listaVideos.find((v) => v?.site === "YouTube" && v?.type === "Trailer") ??
      listaVideos.find((v) => v?.site === "YouTube") ??
      listaVideos[0];

    if (typeof encontrado === "string") {
      if (encontrado.startsWith("http")) trailerUrl = encontrado;
      else trailerKey = encontrado;
    } else if (encontrado) {
      trailerUrl = encontrado.url ?? null;
      trailerKey = encontrado.key ?? null;
    }
  }

  // Si hay clave se usa siempre, porque el trailerUrl del backend llega mal escrito
  if (trailerKey) {
    trailerUrl = `https://www.youtube.com/watch?v=${trailerKey}`;
  }

  return { trailerKey, trailerUrl };
}

function extraerGaleria(base) {
  let origen =
    base.galeria ?? base.gallery ?? base.images ?? base.backdrops ?? [];

  if (!Array.isArray(origen) && origen && typeof origen === "object") {
    origen = origen.backdrops?.length
      ? origen.backdrops
      : (origen.posters ?? []);
  }

  if (!Array.isArray(origen)) return [];

  return origen
    .map((item) => {
      const ruta =
        typeof item === "string"
          ? item
          : (item?.file_path ?? item?.url ?? item?.src);
      return resolverImagen(ruta, TMDB_IMG_BACKDROP);
    })
    .filter(Boolean)
    .slice(0, 12);
}

export function normalizarPelicula(raw) {
  if (!raw || typeof raw !== "object") return null;

  // Soporta tanto objeto plano como { details/movie, trailer, images }
  const anidado = raw.details ?? raw.detail ?? raw.movie ?? raw.pelicula;
  const base =
    anidado && typeof anidado === "object" ? { ...anidado, ...raw } : raw;

  const generosRaw = base.generos ?? base.genres ?? [];
  const generos = Array.isArray(generosRaw)
    ? generosRaw
        .map((g) => (typeof g === "string" ? g : g?.name))
        .filter(Boolean)
    : [];

  const poster = resolverImagen(
    base.poster ??
      base.posterUrl ??
      base.poster_url ??
      base.poster_path ??
      base.imagen,
    TMDB_IMG_POSTER,
  );

  const backdrop =
    resolverImagen(
      base.backdrop ??
        base.backdropUrl ??
        base.backdrop_url ??
        base.backdrop_path,
      TMDB_IMG_BACKDROP,
    ) ?? poster;

  const { trailerKey, trailerUrl } = extraerTrailer(base);

  return {
    id: base.id ?? base.movieId ?? base._id,
    titulo: base.titulo ?? base.title ?? base.name ?? "Sin título",
    puntuacion: Number(
      base.puntuacion ?? base.vote_average ?? base.rating ?? 0,
    ),
    sinopsis:
      base.sinopsis ??
      base.descripcion ??
      base.description ??
      base.overview ??
      "",
    fechaEstreno:
      base.fechaEstreno ?? base.release_date ?? base.releaseDate ?? "",
    duracion: base.duracion ?? base.runtime ?? null,
    generos,
    poster,
    backdrop,
    trailerKey,
    trailerUrl,
    galeria: extraerGaleria(base),
  };
}

export function combinarPelicula(prev, nuevo) {
  if (!prev) return nuevo;
  if (!nuevo) return prev;

  return {
    ...prev,
    id: nuevo.id ?? prev.id,
    titulo:
      nuevo.titulo && nuevo.titulo !== "Sin título"
        ? nuevo.titulo
        : prev.titulo,
    puntuacion: nuevo.puntuacion || prev.puntuacion,
    sinopsis: nuevo.sinopsis || prev.sinopsis,
    fechaEstreno: nuevo.fechaEstreno || prev.fechaEstreno,
    duracion: nuevo.duracion ?? prev.duracion,
    generos: nuevo.generos?.length ? nuevo.generos : prev.generos,
    poster: nuevo.poster || prev.poster,
    backdrop: nuevo.backdrop || prev.backdrop,
    trailerKey: nuevo.trailerKey || prev.trailerKey,
    trailerUrl: nuevo.trailerUrl || prev.trailerUrl,
    galeria: nuevo.galeria?.length ? nuevo.galeria : prev.galeria,
  };
}

export function normalizarCategorias(data) {
  if (!data) return [];

  const origen = data.categories ?? data.data ?? data;

  if (Array.isArray(origen)) {
    const esListaCategorias = origen.some(
      (item) =>
        Array.isArray(item?.movies) ||
        Array.isArray(item?.results) ||
        Array.isArray(item?.peliculas),
    );

    if (esListaCategorias) {
      return origen
        .map((cat, index) => {
          const lista = cat.movies ?? cat.results ?? cat.peliculas ?? [];
          const clave = cat.id ?? cat.key ?? `cat-${index}`;
          return {
            id: String(clave),
            titulo:
              cat.titulo ??
              cat.title ??
              cat.name ??
              formatearTituloCategoria(String(clave)),
            peliculas: lista.map(normalizarPelicula).filter(Boolean),
          };
        })
        .filter((c) => c.peliculas.length > 0);
    }

    return [
      {
        id: "catalogo",
        titulo: "Catálogo",
        peliculas: origen.map(normalizarPelicula).filter(Boolean),
      },
    ];
  }

  if (typeof origen === "object") {
    return Object.entries(origen)
      .map(([clave, valor]) => {
        const lista = Array.isArray(valor)
          ? valor
          : (valor?.results ?? valor?.movies ?? valor?.peliculas ?? null);

        if (!Array.isArray(lista)) return null;

        return {
          id: clave,
          titulo: formatearTituloCategoria(clave),
          peliculas: lista.map(normalizarPelicula).filter(Boolean),
        };
      })
      .filter((c) => c && c.peliculas.length > 0);
  }

  return [];
}
