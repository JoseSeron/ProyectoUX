import { Pressable, Text, StyleSheet } from "react-native";
import { COLORES, RADIOS, ESPACIADO } from "../../styles/tokens";

export default function Chip({ children, activo = false, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.chip,
        activo && styles.chipActivo,
        pressed && onPress && styles.chipPressed,
        style,
      ]}
    >
      <Text style={[styles.texto, activo && styles.textoActivo]}>
        {children}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: ESPACIADO.md,
    paddingVertical: 6,
    borderRadius: RADIOS.pill,
    backgroundColor: COLORES.chipBg,
    borderWidth: 1,
    borderColor: COLORES.borderSubtle,
  },
  chipActivo: {
    backgroundColor: COLORES.btnPrimarioBg,
    borderColor: COLORES.btnPrimarioBg,
  },
  chipPressed: {
    opacity: 0.75,
  },
  texto: {
    color: COLORES.textPrimary,
    fontSize: 13,
    fontWeight: "600",
  },
  textoActivo: {
    color: COLORES.textInverse,
  },
});
