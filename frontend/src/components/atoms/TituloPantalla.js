import { Text, StyleSheet } from "react-native";
import { COLORES, ESPACIADO } from "../../styles/tokens";

export default function TituloPantalla({ children }) {
  return (
    <Text accessibilityRole="header" style={styles.titulo}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  titulo: {
    color: COLORES.textPrimary,
    fontSize: 26,
    fontWeight: "800",
    paddingHorizontal: ESPACIADO.lg,
    paddingTop: ESPACIADO.md,
    paddingBottom: ESPACIADO.sm,
  },
});
