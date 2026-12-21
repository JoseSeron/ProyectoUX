import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORES, RADIOS } from "../../styles/tokens";

export default function IconButton({
  name,
  label,
  onPress,
  size = 22,
  color = COLORES.textPrimary,
  style,
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      style={({ pressed }) => [styles.boton, pressed && styles.pressed, style]}
    >
      <Ionicons name={name} size={size} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    width: 38,
    height: 38,
    borderRadius: RADIOS.pill,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORES.overlay,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.94 }],
  },
});
