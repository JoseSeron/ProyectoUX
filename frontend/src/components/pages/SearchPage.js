import { useMemo, useState } from "react";
import ScreenTemplate from "../templates/ScreenTemplate";
import Aviso from "../atoms/Aviso";
import TituloPantalla from "../atoms/TituloPantalla";
import EstadoVacio from "../molecules/EstadoVacio";
import SearchBar from "../molecules/SearchBar";
import MovieGrid from "../organisms/MovieGrid";
import filtrarPeliculas from "../../utils/filtrarPeliculas";

export default function SearchPage({
  peliculas,
  favoritosIds,
  aviso,
  onSeleccionarPelicula,
  onToggleFavorito,
  onIrAInicio,
}) {
  const [busqueda, setBusqueda] = useState("");
  // Filtra lo que ya está en memoria; no vuelve a consultar al backend
  const resultados = useMemo(
    () => filtrarPeliculas(peliculas, busqueda),
    [peliculas, busqueda],
  );

  return (
    <ScreenTemplate scrollable={false}>
      <TituloPantalla>Buscar</TituloPantalla>
      <SearchBar valor={busqueda} onCambiar={setBusqueda} />
      <Aviso>{aviso}</Aviso>
      <MovieGrid
        peliculas={resultados}
        favoritosIds={favoritosIds}
        onSeleccionarPelicula={onSeleccionarPelicula}
        onToggleFavorito={onToggleFavorito}
        vacio={
          peliculas.length ? (
            <EstadoVacio
              titulo={`Sin resultados para "${busqueda.trim()}"`}
              texto="Prueba con otra parte del título."
            />
          ) : (
            <EstadoVacio
              titulo="El catálogo no ha cargado"
              texto="Revisa en Inicio si ya aparecen las películas."
              boton="Ir a Inicio"
              onPress={onIrAInicio}
            />
          )
        }
      />
    </ScreenTemplate>
  );
}
