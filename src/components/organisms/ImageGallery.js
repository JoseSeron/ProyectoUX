import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  Modal,
  StyleSheet,
} from "react-native";
import IconButton from "../atoms/IconButton";
import { COLORES, RADIOS, ESPACIADO, DIMENSIONES } from "../../styles/tokens";

export default function ImageGallery({ imagenes = [] }) {
  const [imagenActiva, setImagenActiva] = useState(null);

  if (!imagenes.length) return null;

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Galería</Text>

      <FlatList
        data={imagenes}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(uri, index) => `${uri}-${index}`}
        ItemSeparatorComponent={() => <View style={styles.separador} />}
        renderItem={({ item }) => (
          <Pressable onPress={() => setImagenActiva(item)} style={styles.marco}>
            <Image
              source={{ uri: item }}
              style={styles.imagen}
              resizeMode="cover"
            />
          </Pressable>
        )}
      />

      <Modal
        visible={Boolean(imagenActiva)}
        transparent
        animationType="fade"
        onRequestClose={() => setImagenActiva(null)}
      >
        <View style={styles.modalFondo}>
          <IconButton
            name="close"
            label="Cerrar imagen"
            onPress={() => setImagenActiva(null)}
            style={styles.btnCerrar}
          />
          {imagenActiva ? (
            <Image
              source={{ uri: imagenActiva }}
              style={styles.imagenFull}
              resizeMode="contain"
            />
          ) : null}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    marginTop: ESPACIADO.lg,
  },
  titulo: {
    color: COLORES.textPrimary,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: ESPACIADO.sm,
  },
  separador: {
    width: ESPACIADO.sm,
  },
  marco: {
    width: DIMENSIONES.galleryWidth,
    height: DIMENSIONES.galleryHeight,
    borderRadius: RADIOS.card,
    overflow: "hidden",
    backgroundColor: COLORES.surface,
  },
  imagen: {
    width: "100%",
    height: "100%",
  },
  modalFondo: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.94)",
    alignItems: "center",
    justifyContent: "center",
  },
  btnCerrar: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 10,
  },
  imagenFull: {
    width: "94%",
    height: "75%",
  },
});
