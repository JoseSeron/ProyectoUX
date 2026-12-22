import { useState } from "react";
import HomePage from "./src/components/pages/HomePage";
import MovieDetailPage from "./src/components/pages/MovieDetailPage";

export default function App() {
  const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
  const [favoritosIds, setFavoritosIds] = useState([]);

  // En la integración final, Aarón reemplaza esto por movieService.addFavorite / removeFavorite
  const alternarFavorito = (pelicula) => {
    setFavoritosIds((prev) =>
      prev.includes(pelicula.id)
        ? prev.filter((id) => id !== pelicula.id)
        : [...prev, pelicula.id],
    );
  };

  if (peliculaSeleccionada) {
    return (
      <MovieDetailPage
        movieId={peliculaSeleccionada.id}
        peliculaInicial={peliculaSeleccionada}
        esFavorito={favoritosIds.includes(peliculaSeleccionada.id)}
        onToggleFavorito={alternarFavorito}
        onVolver={() => setPeliculaSeleccionada(null)}
      />
    );
  }

  return (
    <HomePage
      favoritosIds={favoritosIds}
      onSeleccionarPelicula={setPeliculaSeleccionada}
      onToggleFavorito={alternarFavorito}
    />
  );
}
