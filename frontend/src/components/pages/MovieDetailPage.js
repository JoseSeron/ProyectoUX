import { useState, useEffect } from "react";
import { View, Text, Image, ActivityIndicator, StyleSheet } from "react-native";
import ScreenTemplate from "../templates/ScreenTemplate";
import IconButton from "../atoms/IconButton";
import FavoriteButton from "../atoms/FavoriteButton";
import RatingBadge from "../atoms/RatingBadge";
import Chip from "../atoms/Chip";
import TrailerButton from "../molecules/TrailerButton";
import ImageGallery from "../organisms/ImageGallery";
import { movieService } from "../../services/api";
import {
  normalizarPelicula,
  combinarPelicula,
} from "../../utils/normalizarPelicula";
import { COLORES, RADIOS, ESPACIADO } from "../../styles/tokens";

export default function MovieDetailPage({
  movieId,
  peliculaInicial = null,
  esFavorito = false,
  onToggleFavorito,
  onVolver,
}) {
  const idConsulta = movieId ?? peliculaInicial?.id;
  const [detalle, setDetalle] = useState(peliculaInicial);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (!idConsulta) return;
    let activo = true;

    async function cargarDetalle() {
      try {
        setCargando(true);
        const data = await movieService.getMovieDetail(idConsulta);
        const normalizada = normalizarPelicula(data);
        if (activo && normalizada) {
          setDetalle((prev) => combinarPelicula(prev, normalizada));
        }
      } catch {
        // Si falla el detalle, mantiene la información básica que ya llegó en peliculaInicial
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargarDetalle();
    return () => {
      activo = false;
    };
  }, [idConsulta]);

  if (!detalle) {
    return (
      <ScreenTemplate scrollable={false} contentStyle={styles.centro}>
        <ActivityIndicator size="large" color={COLORES.acento} />
      </ScreenTemplate>
    );
  }

  const bannerUri = detalle.backdrop || detalle.poster;
  const metaPartes = [
    detalle.fechaEstreno ? detalle.fechaEstreno.slice(0, 4) : null,
    detalle.duracion ? `${detalle.duracion} min` : null,
  ].filter(Boolean);

  return (
    <ScreenTemplate>
      <View style={styles.hero}>
        {bannerUri ? (
          <Image
            source={{ uri: bannerUri }}
            style={styles.backdrop}
            resizeMode="cover"
          />
        ) : (
          <View
            style={[styles.backdrop, { backgroundColor: COLORES.surface }]}
          />
        )}
        <View style={styles.heroOverlay} />

        <View style={styles.barraSuperior}>
          <IconButton name="arrow-back" label="Volver" onPress={onVolver} />
          <FavoriteButton
            esFavorito={esFavorito}
            onToggle={() => onToggleFavorito?.(detalle)}
            size={22}
          />
        </View>
      </View>

      <View style={styles.cuerpo}>
        <View style={styles.encabezadoPelicula}>
          {detalle.poster ? (
            <Image
              source={{ uri: detalle.poster }}
              style={styles.posterPequeno}
              resizeMode="cover"
            />
          ) : null}

          <View style={styles.encabezadoInfo}>
            <Text style={styles.titulo}>{detalle.titulo}</Text>

            <View style={styles.filaMeta}>
              <RatingBadge puntuacion={detalle.puntuacion} />
              {metaPartes.length > 0 && (
                <Text style={styles.metaTexto}>{metaPartes.join(" • ")}</Text>
              )}
            </View>
          </View>
        </View>

        {detalle.generos?.length > 0 && (
          <View style={styles.generos}>
            {detalle.generos.map((g) => (
              <Chip key={g}>{g}</Chip>
            ))}
          </View>
        )}

        <View style={styles.accionTrailer}>
          <TrailerButton
            trailerUrl={detalle.trailerUrl}
            trailerKey={detalle.trailerKey}
          />
        </View>

        <View style={styles.bloque}>
          <Text style={styles.subtitulo}>Sinopsis</Text>
          <Text style={styles.sinopsis}>
            {detalle.sinopsis || "Sin descripción disponible."}
          </Text>
        </View>

        {cargando ? (
          <ActivityIndicator
            color={COLORES.acento}
            style={{ marginTop: ESPACIADO.md }}
          />
        ) : (
          <ImageGallery imagenes={detalle.galeria} />
        )}
      </View>
    </ScreenTemplate>
  );
}

const styles = StyleSheet.create({
  centro: {
    alignItems: "center",
    justifyContent: "center",
  },
  hero: {
    width: "100%",
    height: 240,
    position: "relative",
    backgroundColor: COLORES.surface,
  },
  backdrop: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(0, 0, 0, 0.35)",
  },
  barraSuperior: {
    position: "absolute",
    top: ESPACIADO.md,
    left: ESPACIADO.lg,
    right: ESPACIADO.lg,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cuerpo: {
    paddingHorizontal: ESPACIADO.lg,
    marginTop: -54,
  },
  encabezadoPelicula: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: ESPACIADO.md,
  },
  posterPequeno: {
    width: 108,
    height: 160,
    borderRadius: RADIOS.card,
    backgroundColor: COLORES.surface,
    borderWidth: 1,
    borderColor: COLORES.border,
  },
  encabezadoInfo: {
    flex: 1,
    paddingBottom: 4,
    gap: ESPACIADO.sm,
  },
  titulo: {
    color: COLORES.textPrimary,
    fontSize: 22,
    fontWeight: "800",
    lineHeight: 27,
  },
  filaMeta: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: ESPACIADO.sm,
  },
  metaTexto: {
    color: COLORES.textSecondary,
    fontSize: 13,
    fontWeight: "500",
  },
  generos: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: ESPACIADO.sm,
    marginTop: ESPACIADO.lg,
  },
  accionTrailer: {
    marginTop: ESPACIADO.lg,
  },
  bloque: {
    marginTop: ESPACIADO.lg,
    gap: ESPACIADO.sm,
  },
  subtitulo: {
    color: COLORES.textPrimary,
    fontSize: 18,
    fontWeight: "700",
  },
  sinopsis: {
    color: COLORES.textSecondary,
    fontSize: 15,
    lineHeight: 22,
  },
});
