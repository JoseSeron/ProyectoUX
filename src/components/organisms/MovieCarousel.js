import { View, Text, FlatList, StyleSheet } from "react-native";
import MovieCard from "../molecules/MovieCard";
import { COLORES, ESPACIADO } from "../../styles/tokens";

export default function MovieCarousel({
  titulo,
  peliculas = [],
  favoritosIds = [],
  onSeleccionarPelicula,
  onToggleFavorito,
}) {
  if (!peliculas.length) return null;

  return (
    <View style={styles.seccion}>
      <Text style={styles.titulo}>{titulo}</Text>

      <FlatList
        data={peliculas}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.lista}
        ItemSeparatorComponent={() => <View style={styles.separador} />}
        renderItem={({ item }) => (
          <MovieCard
            pelicula={item}
            esFavorito={favoritosIds.includes(item.id)}
            onSeleccionar={onSeleccionarPelicula}
            onToggleFavorito={onToggleFavorito}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  seccion: {
    marginBottom: ESPACIADO.xl,
  },
  titulo: {
    color: COLORES.textPrimary,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: ESPACIADO.md,
    paddingHorizontal: ESPACIADO.lg,
  },
  lista: {
    paddingHorizontal: ESPACIADO.lg,
  },
  separador: {
    width: ESPACIADO.md,
  },
});
