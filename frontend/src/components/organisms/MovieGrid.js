import { FlatList, View, StyleSheet, useWindowDimensions } from "react-native";
import MovieCard from "../molecules/MovieCard";
import { DIMENSIONES, ESPACIADO } from "../../styles/tokens";

// Cuadrícula con las tarjetas de Elvis; la usan Buscar y Favoritos
export default function MovieGrid({
  peliculas,
  favoritosIds,
  onSeleccionarPelicula,
  onToggleFavorito,
  vacio,
}) {
  const { width } = useWindowDimensions();
  const columnas = Math.max(
    2,
    Math.floor(width / (DIMENSIONES.cardWidth + ESPACIADO.lg)),
  );

  return (
    <FlatList
      key={columnas} // FlatList no permite cambiar numColumns sin volver a montarse
      data={peliculas}
      numColumns={columnas}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <View style={[styles.celda, { width: `${100 / columnas}%` }]}>
          <MovieCard
            pelicula={item}
            esFavorito={favoritosIds.includes(item.id)}
            onSeleccionar={onSeleccionarPelicula}
            onToggleFavorito={onToggleFavorito}
          />
        </View>
      )}
      ListEmptyComponent={vacio}
      contentContainerStyle={styles.contenido}
      keyboardShouldPersistTaps="handled"
    />
  );
}

const styles = StyleSheet.create({
  contenido: {
    paddingVertical: ESPACIADO.lg,
  },
  celda: {
    alignItems: "center",
    marginBottom: ESPACIADO.lg,
  },
});
