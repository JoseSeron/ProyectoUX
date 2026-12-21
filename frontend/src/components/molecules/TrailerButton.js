import { Pressable, Text, Linking, Alert, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORES, RADIOS, ESPACIADO } from "../../styles/tokens";

export default function TrailerButton({ trailerUrl, trailerKey }) {
  const urlFinal =
    trailerUrl ||
    (trailerKey ? `https://www.youtube.com/watch?v=${trailerKey}` : null);
  const disponible = Boolean(urlFinal);

  const abrirTrailer = async () => {
    if (!disponible) {
      Alert.alert(
        "Tráiler no disponible",
        "Esta película no tiene un tráiler registrado.",
      );
      return;
    }

    try {
      const soportado = await Linking.canOpenURL(urlFinal);
      if (soportado) {
        await Linking.openURL(urlFinal);
      } else {
        Alert.alert(
          "No se pudo abrir",
          "No se encontró una app compatible para abrir el video.",
        );
      }
    } catch {
      Alert.alert("Error", "Ocurrió un problema al intentar abrir el tráiler.");
    }
  };

  return (
    <Pressable
      onPress={abrirTrailer}
      disabled={!disponible}
      style={({ pressed }) => [
        styles.boton,
        !disponible && styles.botonDeshabilitado,
        pressed && disponible && styles.botonPressed,
      ]}
    >
      <Ionicons
        name="play"
        size={18}
        color={disponible ? COLORES.textPrimary : COLORES.textSecondary}
      />
      <Text style={[styles.texto, !disponible && styles.textoDeshabilitado]}>
        {disponible ? "Ver tráiler" : "Sin tráiler disponible"}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: ESPACIADO.sm,
    backgroundColor: COLORES.acento,
    paddingVertical: 13,
    paddingHorizontal: ESPACIADO.lg,
    borderRadius: RADIOS.card,
  },
  botonDeshabilitado: {
    backgroundColor: COLORES.surface,
    borderWidth: 1,
    borderColor: COLORES.border,
  },
  botonPressed: {
    opacity: 0.85,
  },
  texto: {
    color: COLORES.textPrimary,
    fontSize: 15,
    fontWeight: "700",
  },
  textoDeshabilitado: {
    color: COLORES.textSecondary,
  },
});
