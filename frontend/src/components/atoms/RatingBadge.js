import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORES, RADIOS } from "../../styles/tokens";

export default function RatingBadge({ puntuacion = 0, style }) {
  const valor = Number(puntuacion) ? Number(puntuacion).toFixed(1) : "N/A";

  return (
    <View style={[styles.badge, style]}>
      <Ionicons name="star" size={12} color={COLORES.estrella} />
      <Text style={styles.texto}>{valor}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: RADIOS.sm,
    backgroundColor: COLORES.overlay,
  },
  texto: {
    color: COLORES.textPrimary,
    fontSize: 12,
    fontWeight: "700",
  },
});
