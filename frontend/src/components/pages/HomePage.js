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
import { movieService } from "../../services/api";
import { normalizarCategorias } from "../../utils/normalizarPelicula";
import { COLORES, RADIOS, ESPACIADO } from "../../styles/tokens";

export default function HomePage({
  favoritosIds = [],
  onSeleccionarPelicula,
  onToggleFavorito,
  onCatalogoCargado,
  headerExtra = null,
}) {
  const [categorias, setCategorias] = useState([]);
  const [filtroActivo, setFiltroActivo] = useState("todas");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarPeliculas = useCallback(async () => {
    try {
      setCargando(true);
      setError(null);

      const data = await movieService.getCategories();
      const listaCategorias = normalizarCategorias(data);
      setCategorias(listaCategorias);

      if (onCatalogoCargado) {
        const mapa = new Map();
        listaCategorias.forEach((cat) => {
          cat.peliculas.forEach((p) => mapa.set(p.id, p));
        });
        onCatalogoCargado(Array.from(mapa.values()));
      }
    } catch (err) {
      setError(err.message || "No se pudo conectar con el servidor.");
    } finally {
      setCargando(false);
    }
  }, [onCatalogoCargado]);

  useEffect(() => {
    cargarPeliculas();
  }, [cargarPeliculas]);

  const categoriasVisibles =
    filtroActivo === "todas"
      ? categorias
      : categorias.filter((c) => c.id === filtroActivo);

  return (
    <ScreenTemplate>
      <View style={styles.header}>
        <Text style={styles.marca}>CINEAPP</Text>
        <Text style={styles.subtitulo}>Explora el catálogo</Text>
      </View>

      {headerExtra}

      {categorias.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsFila}
        >
          <Chip
            activo={filtroActivo === "todas"}
            onPress={() => setFiltroActivo("todas")}
          >
            Todas
          </Chip>
          {categorias.map((cat) => (
            <Chip
              key={cat.id}
              activo={filtroActivo === cat.id}
              onPress={() => setFiltroActivo(cat.id)}
            >
              {cat.titulo}
            </Chip>
          ))}
        </ScrollView>
      )}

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
      ) : categoriasVisibles.length === 0 ? (
        <View style={styles.centro}>
          <Text style={styles.estadoTexto}>No hay películas disponibles.</Text>
        </View>
      ) : (
        categoriasVisibles.map((cat) => (
          <MovieCarousel
            key={cat.id}
            titulo={cat.titulo}
            peliculas={cat.peliculas}
            favoritosIds={favoritosIds}
            onSeleccionarPelicula={onSeleccionarPelicula}
            onToggleFavorito={onToggleFavorito}
          />
        ))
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
