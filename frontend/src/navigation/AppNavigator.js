import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { DarkTheme, NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Aviso from "../components/atoms/Aviso";
import BarraSesion from "../components/molecules/BarraSesion";
import FavoritesPage from "../components/pages/FavoritesPage";
import HomePage from "../components/pages/HomePage";
import MovieDetailPage from "../components/pages/MovieDetailPage";
import SearchPage from "../components/pages/SearchPage";
import useFavoritos from "../hooks/useFavoritos";
import { COLORES } from "../styles/tokens";

const Tabs = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const tema = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: COLORES.acento,
    background: COLORES.bgPage,
    card: COLORES.bgBase,
    text: COLORES.textPrimary,
    border: COLORES.border,
  },
};

const icono = (nombre) => ({
  tabBarIcon: ({ color, size }) => (
    <Ionicons name={nombre} color={color} size={size} />
  ),
});

export default function AppNavigator({ userId, correo, onCerrarSesion }) {
  // HomePage carga el catálogo y lo entrega aquí para el buscador
  const [peliculas, setPeliculas] = useState([]);
  const { favoritos, estado, aviso, alternarFavorito, recargar } =
    useFavoritos(userId);
  const favoritosIds = favoritos.map((p) => p.id);

  return (
    <NavigationContainer theme={tema}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Principal">
          {({ navigation }) => {
            const abrirDetalle = (pelicula) =>
              navigation.navigate("Detalle", { pelicula });
            const comunes = {
              favoritosIds,
              onSeleccionarPelicula: abrirDetalle,
              onToggleFavorito: alternarFavorito,
            };
            return (
              <Tabs.Navigator screenOptions={{ headerShown: false }}>
                <Tabs.Screen name="Inicio" options={icono("home")}>
                  {() => (
                    <HomePage
                      {...comunes}
                      onCatalogoCargado={setPeliculas}
                      headerExtra={
                        <>
                          <BarraSesion
                            correo={correo}
                            onCerrarSesion={onCerrarSesion}
                          />
                          <Aviso>{aviso}</Aviso>
                        </>
                      }
                    />
                  )}
                </Tabs.Screen>
                <Tabs.Screen name="Buscar" options={icono("search")}>
                  {(tab) => (
                    <SearchPage
                      {...comunes}
                      peliculas={peliculas}
                      aviso={aviso}
                      onIrAInicio={() => tab.navigation.navigate("Inicio")}
                    />
                  )}
                </Tabs.Screen>
                <Tabs.Screen name="Favoritos" options={icono("heart")}>
                  {(tab) => (
                    <FavoritesPage
                      {...comunes}
                      favoritos={favoritos}
                      estado={estado}
                      aviso={aviso}
                      onReintentar={recargar}
                      onIrABuscar={() => tab.navigation.navigate("Buscar")}
                    />
                  )}
                </Tabs.Screen>
              </Tabs.Navigator>
            );
          }}
        </Stack.Screen>
        <Stack.Screen name="Detalle">
          {({ navigation, route }) => (
            <MovieDetailPage
              movieId={route.params.pelicula.id}
              peliculaInicial={route.params.pelicula}
              esFavorito={favoritosIds.includes(route.params.pelicula.id)}
              onToggleFavorito={alternarFavorito}
              onVolver={() => navigation.goBack()}
            />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
