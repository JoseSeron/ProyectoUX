import { View, Text, StyleSheet } from "react-native";
import Chip from "../atoms/Chip";
import { COLORES, ESPACIADO } from "../../styles/tokens";

export default function BarraSesion({ correo, onCerrarSesion }) {
  return (
    <View style={styles.fila}>
      <Text style={styles.correo} numberOfLines={1}>
        {correo}
      </Text>
      <Chip onPress={onCerrarSesion}>Cerrar sesión</Chip>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: ESPACIADO.md,
    paddingHorizontal: ESPACIADO.lg,
  },
  correo: {
    flexShrink: 1,
    color: COLORES.textSecondary,
    fontSize: 14,
  },
});
