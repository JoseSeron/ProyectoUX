import { useEffect, useState } from "react"; // NUEVO: useEffect
import { View, Button } from "react-native"; // NUEVO
import { onAuthStateChanged, signOut } from "firebase/auth"; // NUEVO
import { auth } from "./src/config/firebase"; // NUEVO
import Autentificacion from "./src/components/pages/Autentificacion"; // NUEVO
import HomePage from "./src/components/pages/HomePage";
import MovieDetailPage from "./src/components/pages/MovieDetailPage";

export default function App() {
  const [usuario, setUsuario] = useState(undefined); // NUEVO
  const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
  const [favoritosIds, setFavoritosIds] = useState([]);

  // NUEVO: escucha cuando alguien entra o sale
  useEffect(
    () =>
      onAuthStateChanged(auth, (user) => {
        setUsuario(user);
        setPeliculaSeleccionada(null);
        setFavoritosIds([]);
      }),
    [],
  );

  // Lógica temporal para que Aaron la cambie
  const alternarFavorito = (pelicula) => {
    setFavoritosIds((prev) =>
      prev.includes(pelicula.id)
        ? prev.filter((id) => id !== pelicula.id)
        : [...prev, pelicula.id],
    );
  };

  // NUEVO: proteger la app
  if (usuario === undefined) return null;
  if (!usuario) return <Autentificacion />;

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

  // NUEVO: View y botón para cerrar sesión
  return (
    <View style={{ flex: 1 }}>
      <HomePage
        favoritosIds={favoritosIds}
        onSeleccionarPelicula={setPeliculaSeleccionada}
        onToggleFavorito={alternarFavorito}
      />
      <View style={{ paddingBottom: 40 }}>
        <Button title="Cerrar sesión" onPress={() => signOut(auth)} />
      </View>
    </View>
  );
}