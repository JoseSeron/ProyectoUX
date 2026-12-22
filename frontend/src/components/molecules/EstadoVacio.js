import { View, Text, Pressable, StyleSheet } from "react-native";
import { COLORES, RADIOS, ESPACIADO } from "../../styles/tokens";

// Mensaje para listas vacías, búsquedas sin resultados o errores
export default function EstadoVacio({ titulo, texto, boton, onPress }) {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>{titulo}</Text>
      {texto ? <Text style={styles.texto}>{texto}</Text> : null}
      {boton ? (
        <Pressable
          accessibilityRole="button"
          onPress={onPress}
          style={styles.boton}
        >
          <Text style={styles.botonTexto}>{boton}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    alignItems: "center",
    paddingVertical: 64,
    paddingHorizontal: ESPACIADO.lg,
    gap: ESPACIADO.md,
  },
  titulo: {
    color: COLORES.textPrimary,
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  texto: {
    color: COLORES.textSecondary,
    fontSize: 14,
    textAlign: "center",
  },
  boton: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: ESPACIADO.lg,
    borderRadius: RADIOS.pill,
    backgroundColor: COLORES.btnPrimarioBg,
  },
  botonTexto: {
    color: COLORES.btnPrimarioTexto,
    fontWeight: "700",
  },
});
