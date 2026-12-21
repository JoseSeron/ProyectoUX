import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  View,
  Platform,
  StyleSheet,
} from "react-native";
import { COLORES } from "../../styles/tokens";

export default function ScreenTemplate({
  children,
  scrollable = true,
  style,
  contentStyle,
}) {
  return (
    <SafeAreaView style={[styles.safeArea, style]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORES.bgPage} />

      {scrollable ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollContent, contentStyle]}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.contenidoFijo, contentStyle]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORES.bgPage,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  contenidoFijo: {
    flex: 1,
  },
});
