import { useCallback, useEffect, useRef, useState } from "react";
import { movieService } from "../services/api";
import { normalizarPelicula } from "../utils/normalizarPelicula";

// El backend guarda la película con sus propios nombres de campos
function aFormatoBackend(pelicula) {
  return {
    id: pelicula.id,
    title: pelicula.titulo,
    rating: pelicula.puntuacion,
    overview: pelicula.sinopsis,
    poster: pelicula.poster,
    backdrop: pelicula.backdrop,
    releaseDate: pelicula.fechaEstreno,
  };
}

// Lista de favoritos del usuario, guardada en el backend
export default function useFavoritos(userId) {
  const [favoritos, setFavoritos] = useState([]);
  const [estado, setEstado] = useState("cargando"); // cargando | listo | error
  const [aviso, setAviso] = useState("");
  const guardando = useRef(new Set()); // películas con un guardado en curso
  const usuarioActual = useRef(userId);

  const recargar = useCallback(async () => {
    usuarioActual.current = userId;
    setFavoritos([]);
    setAviso("");
    setEstado("cargando");
    try {
      const lista = await movieService.getFavorites(userId);
      if (usuarioActual.current !== userId) return; // cambió la sesión mientras cargaba
      setFavoritos(lista.map(normalizarPelicula));
      setEstado("listo");
    } catch {
      if (usuarioActual.current === userId) setEstado("error");
    }
  }, [userId]);

  useEffect(() => {
    recargar();
  }, [recargar]);

  // El corazón cambia al instante; si el backend falla, vuelve a como estaba
  const alternarFavorito = async (pelicula) => {
    if (estado !== "listo") {
      setAviso(
        "Tus favoritos no han cargado. Abre la pestaña Favoritos e intenta de nuevo.",
      );
      return;
    }
    if (guardando.current.has(pelicula.id)) return; // evita guardar dos veces por doble toque
    guardando.current.add(pelicula.id);
    setAviso("");

    const estaba = favoritos.some((p) => p.id === pelicula.id);
    const agregar = (lista) => [...lista, pelicula];
    const quitar = (lista) => lista.filter((p) => p.id !== pelicula.id);

    setFavoritos(estaba ? quitar : agregar);
    try {
      if (estaba) await movieService.removeFavorite(userId, pelicula.id);
      else await movieService.addFavorite(userId, aFormatoBackend(pelicula));
    } catch {
      if (usuarioActual.current === userId) {
        setFavoritos(estaba ? agregar : quitar);
        setAviso("No se pudo guardar el cambio. Revisa tu conexión.");
      }
    } finally {
      guardando.current.delete(pelicula.id);
    }
  };

  return { favoritos, estado, aviso, alternarFavorito, recargar };
}
