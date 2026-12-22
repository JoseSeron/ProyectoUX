import AsyncStorage from "@react-native-async-storage/async-storage";

const CLAVE = "catalogo";

export async function guardarCatalogo(catalogo) {
  await AsyncStorage.setItem(CLAVE, JSON.stringify(catalogo));
}

export async function leerCatalogo() {
  const guardado = await AsyncStorage.getItem(CLAVE);
  return guardado ? JSON.parse(guardado) : null;
}
