import { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import ScreenTemplate from "../templates/ScreenTemplate";
import Chip from "../atoms/Chip";
import MovieCarousel from "../organisms/MovieCarousel";
import { obtenerCatalogoInicio } from "../../services/moviesApi";
import { COLORES, RADIOS, ESPACIADO } from "../../styles/tokens";

const FILTROS = [
  { id: "todas", label: "Todas" },
  { id: "nowPlaying", label: "En cartelera" },
  { id: "upcoming", label: "Próximamente" },
  { id: "topRated", label: "Mejor valoradas" },
];

export default function HomePage({
  favoritosIds = [],
  onSeleccionarPelicula,
  onToggleFavorito,
  onCatalogoCargado,
  headerExtra = null, // Espacio opcional por si Aarón quiere montar su SearchBar arriba
}) {
  const [catalogo, setCatalogo] = useState({
    nowPlaying: [],
    upcoming: [],
    topRated: [],
  });
  const [filtroActivo, setFiltroActivo] = useState("todas");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarPeliculas = useCallback(async () => {
    try {
      setCargando(true);
      setError(null);
      const data = await obtenerCatalogoInicio();
      setCatalogo(data);

      // Entrega lista única de películas cargadas en memoria para el buscador de Aarón
      if (onCatalogoCargado) {
        const mapa = new Map();
        [...data.nowPlaying, ...data.upcoming, ...data.topRated].forEach(
          (p) => {
            mapa.set(p.id, p);
          },
        );
        onCatalogoCargado(Array.from(mapa.values()));
      }
    } catch (err) {
      setError(err.message || "No se pudo cargar el catálogo.");
    } finally {
      setCargando(false);
    }
  }, [onCatalogoCargado]);

  useEffect(() => {
    cargarPeliculas();
  }, [cargarPeliculas]);

  const mostrar = (clave) => filtroActivo === "todas" || filtroActivo === clave;

  return (
    <ScreenTemplate>
      <View style={styles.header}>
        <Text style={styles.marca}>CINEAPP</Text>
        <Text style={styles.subtitulo}>Explora el catálogo</Text>
      </View>

      {headerExtra}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsFila}
      >
        {FILTROS.map((f) => (
          <Chip
            key={f.id}
            activo={filtroActivo === f.id}
            onPress={() => setFiltroActivo(f.id)}
          >
            {f.label}
          </Chip>
        ))}
      </ScrollView>

      {cargando ? (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color={COLORES.acento} />
          <Text style={styles.estadoTexto}>Cargando películas...</Text>
        </View>
      ) : error ? (
        <View style={styles.centro}>
          <Text style={styles.errorTexto}>{error}</Text>
          <Pressable style={styles.btnReintentar} onPress={cargarPeliculas}>
            <Text style={styles.btnReintentarTexto}>Reintentar</Text>
          </Pressable>
        </View>
      ) : (
        <>
          {mostrar("nowPlaying") && (
            <MovieCarousel
              titulo="Now Playing"
              peliculas={catalogo.nowPlaying}
              favoritosIds={favoritosIds}
              onSeleccionarPelicula={onSeleccionarPelicula}
              onToggleFavorito={onToggleFavorito}
            />
          )}
          {mostrar("upcoming") && (
            <MovieCarousel
              titulo="Upcoming"
              peliculas={catalogo.upcoming}
              favoritosIds={favoritosIds}
              onSeleccionarPelicula={onSeleccionarPelicula}
              onToggleFavorito={onToggleFavorito}
            />
          )}
          {mostrar("topRated") && (
            <MovieCarousel
              titulo="Top Rated"
              peliculas={catalogo.topRated}
              favoritosIds={favoritosIds}
              onSeleccionarPelicula={onSeleccionarPelicula}
              onToggleFavorito={onToggleFavorito}
            />
          )}
        </>
      )}
    </ScreenTemplate>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: ESPACIADO.lg,
    paddingTop: ESPACIADO.md,
    paddingBottom: ESPACIADO.sm,
  },
  marca: {
    color: COLORES.acento,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  subtitulo: {
    color: COLORES.textPrimary,
    fontSize: 26,
    fontWeight: "800",
    marginTop: 2,
  },
  chipsFila: {
    paddingHorizontal: ESPACIADO.lg,
    paddingVertical: ESPACIADO.md,
    gap: ESPACIADO.sm,
  },
  centro: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 64,
    paddingHorizontal: ESPACIADO.lg,
    gap: ESPACIADO.md,
  },
  estadoTexto: {
    color: COLORES.textSecondary,
    fontSize: 14,
  },
  errorTexto: {
    color: COLORES.textSecondary,
    textAlign: "center",
    fontSize: 14,
  },
  btnReintentar: {
    backgroundColor: COLORES.btnPrimarioBg,
    paddingHorizontal: ESPACIADO.lg,
    paddingVertical: 10,
    borderRadius: RADIOS.pill,
  },
  btnReintentarTexto: {
    color: COLORES.btnPrimarioTexto,
    fontWeight: "700",
  },
});
