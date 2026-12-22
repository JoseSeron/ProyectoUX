import { ActivityIndicator } from "react-native";
import ScreenTemplate from "../templates/ScreenTemplate";
import Aviso from "../atoms/Aviso";
import TituloPantalla from "../atoms/TituloPantalla";
import EstadoVacio from "../molecules/EstadoVacio";
import MovieGrid from "../organisms/MovieGrid";
import { COLORES } from "../../styles/tokens";

export default function FavoritesPage({
  favoritos,
  favoritosIds,
  estado,
  aviso,
  onSeleccionarPelicula,
  onToggleFavorito,
  onReintentar,
  onIrABuscar,
}) {
  return (
    <ScreenTemplate scrollable={false}>
      <TituloPantalla>Favoritos</TituloPantalla>
      <Aviso>{aviso}</Aviso>
      {estado === "cargando" ? (
        <ActivityIndicator size="large" color={COLORES.acento} />
      ) : null}
      {estado === "error" ? (
        <EstadoVacio
          titulo="No se pudieron cargar tus favoritos"
          texto="Revisa tu conexión e intenta de nuevo."
          boton="Reintentar"
          onPress={onReintentar}
        />
      ) : null}
      {estado === "listo" ? (
        <MovieGrid
          peliculas={favoritos}
          favoritosIds={favoritosIds}
          onSeleccionarPelicula={onSeleccionarPelicula}
          onToggleFavorito={onToggleFavorito}
          vacio={
            <EstadoVacio
              titulo="Todavía no tienes favoritos"
              texto="Toca el corazón de una película para guardarla aquí."
              boton="Buscar películas"
              onPress={onIrABuscar}
            />
          }
        />
      ) : null}
    </ScreenTemplate>
  );
}
