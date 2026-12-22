import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORES, RADIOS, ESPACIADO } from "../../styles/tokens";

export default function SearchBar({ valor, onCambiar }) {
  return (
    <View style={styles.barra}>
      <Ionicons name="search" size={20} color={COLORES.textSecondary} />
      <TextInput
        accessibilityLabel="Buscar película"
        autoCorrect={false}
        onChangeText={onCambiar}
        placeholder="Buscar por título"
        placeholderTextColor={COLORES.textSecondary}
        returnKeyType="search"
        style={styles.input}
        value={valor}
      />
      {valor ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Borrar búsqueda"
          onPress={() => onCambiar("")}
          style={styles.borrar}
        >
          <Ionicons
            name="close-circle"
            size={20}
            color={COLORES.textSecondary}
          />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  barra: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 48,
    marginHorizontal: ESPACIADO.lg,
    marginTop: ESPACIADO.sm,
    paddingLeft: ESPACIADO.md,
    borderRadius: RADIOS.card,
    borderWidth: 1,
    borderColor: COLORES.border,
    backgroundColor: COLORES.surface,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: ESPACIADO.sm,
    paddingVertical: ESPACIADO.sm,
    color: COLORES.textPrimary,
    fontSize: 16,
  },
  borrar: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
});
