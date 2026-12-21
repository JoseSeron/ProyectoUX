import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORES, RADIOS } from "../../styles/tokens";

export default function FavoriteButton({
  esFavorito = false,
  onToggle,
  size = 20,
  style,
}) {
  const manejarPresion = (e) => {
    e?.stopPropagation?.();
    onToggle?.();
  };

  return (
    <Pressable
      onPress={manejarPresion}
      accessibilityRole="button"
      accessibilityLabel={
        esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"
      }
      hitSlop={8}
      style={({ pressed }) => [styles.boton, pressed && styles.pressed, style]}
    >
      <Ionicons
        name={esFavorito ? "heart" : "heart-outline"}
        size={size}
        color={esFavorito ? COLORES.acento : COLORES.textPrimary}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    width: 34,
    height: 34,
    borderRadius: RADIOS.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORES.overlay,
  },
  pressed: {
    transform: [{ scale: 0.9 }],
  },
});
