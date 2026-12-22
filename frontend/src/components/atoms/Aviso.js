import { Text, StyleSheet } from "react-native";
import { COLORES, ESPACIADO, RADIOS } from "../../styles/tokens";

export default function Aviso({ children }) {
  if (!children) return null;
  return (
    <Text accessibilityLiveRegion="polite" style={styles.aviso}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  aviso: {
    marginHorizontal: ESPACIADO.lg,
    marginTop: ESPACIADO.sm,
    padding: ESPACIADO.md,
    borderRadius: RADIOS.card,
    overflow: "hidden",
    backgroundColor: COLORES.surfaceElevated,
    color: COLORES.textPrimary,
    fontSize: 14,
  },
});
