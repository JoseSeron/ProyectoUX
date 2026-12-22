import { guardarCatalogo, leerCatalogo } from "./catalogoCache";

const BASE_URL = "https://steadily-reformist-stuffing.ngrok-free.dev";

const headers = {
  "Content-Type": "application/json",
  "ngrok-skip-browser-warning": "true",
};

async function manejarRespuesta(res) {
  if (!res.ok) {
    throw new Error(`Error del servidor (${res.status})`);
  }
  return await res.json();
}

export const movieService = {
  // 1. Extraer Categorias -> Elvis y Aaron
  getCategories: async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/movies/categories`, { headers });
      const data = await manejarRespuesta(res);
      guardarCatalogo(data).catch(() => {});
      return data;
    } catch (error) {
      // Sin conexión: se usa el último catálogo guardado, si hay uno
      const guardado = await leerCatalogo().catch(() => null);
      if (guardado) return guardado;
      throw error;
    }
  },

  // 2. Extraer trailers, detalles, e imagenes de una pelicula -> Elvis y Aaron
  getMovieDetail: async (movieId) => {
    const res = await fetch(`${BASE_URL}/api/movies/${movieId}`, { headers });
    return await manejarRespuesta(res);
  },

  // 3. Extraer favoritos de un usuario en especifico -> Aaron y Jose
  getFavorites: async (userId) => {
    const res = await fetch(`${BASE_URL}/api/favorites/${userId}`, { headers });
    return await manejarRespuesta(res);
  },

  // 4. Guardar pelicula en favoritos -> Aaron
  addFavorite: async (userId, movie) => {
    const res = await fetch(`${BASE_URL}/api/favorites`, {
      method: "POST",
      headers,
      body: JSON.stringify({ userId, movie }),
    });
    return await manejarRespuesta(res);
  },

  // 5. Quitar pelicula de favoritos -> Aaron
  removeFavorite: async (userId, movieId) => {
    const res = await fetch(`${BASE_URL}/api/favorites/${userId}/${movieId}`, {
      method: "DELETE",
      headers,
    });
    return await manejarRespuesta(res);
  },
};
