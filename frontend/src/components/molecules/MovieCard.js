import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import RatingBadge from "../atoms/RatingBadge";
import FavoriteButton from "../atoms/FavoriteButton";
import { COLORES, RADIOS, ESPACIADO, DIMENSIONES } from "../../styles/tokens";

export default function MovieCard({
  pelicula,
  esFavorito = false,
  onSeleccionar,
  onToggleFavorito,
}) {
  const anio = pelicula.fechaEstreno ? pelicula.fechaEstreno.slice(0, 4) : "";

  return (
    <Pressable
      onPress={() => onSeleccionar?.(pelicula)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.posterContenedor}>
        {pelicula.poster ? (
          <Image
            source={{ uri: pelicula.poster }}
            style={styles.poster}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.poster, styles.posterPlaceholder]}>
            <Text style={styles.placeholderTexto}>Sin póster</Text>
          </View>
        )}

        <RatingBadge
          puntuacion={pelicula.puntuacion}
          style={styles.badgePosicion}
        />

        <FavoriteButton
          esFavorito={esFavorito}
          onToggle={() => onToggleFavorito?.(pelicula)}
          size={18}
          style={styles.favPosicion}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.titulo} numberOfLines={2}>
          {pelicula.titulo}
        </Text>
        {anio ? <Text style={styles.subtitulo}>{anio}</Text> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: DIMENSIONES.cardWidth,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  posterContenedor: {
    width: DIMENSIONES.cardWidth,
    height: DIMENSIONES.cardPosterHeight,
    borderRadius: RADIOS.card,
    overflow: "hidden",
    backgroundColor: COLORES.surface,
    position: "relative",
  },
  poster: {
    width: "100%",
    height: "100%",
  },
  posterPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderTexto: {
    color: COLORES.textSecondary,
    fontSize: 12,
  },
  badgePosicion: {
    position: "absolute",
    bottom: ESPACIADO.sm,
    left: ESPACIADO.sm,
  },
  favPosicion: {
    position: "absolute",
    top: ESPACIADO.sm,
    right: ESPACIADO.sm,
  },
  info: {
    marginTop: ESPACIADO.sm,
    gap: 2,
  },
  titulo: {
    color: COLORES.textPrimary,
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 18,
  },
  subtitulo: {
    color: COLORES.textSecondary,
    fontSize: 12,
  },
});
