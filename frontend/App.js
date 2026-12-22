import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./src/config/firebase";
import Autentificacion from "./src/components/pages/Autentificacion";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  const [usuario, setUsuario] = useState(undefined);

  // Escucha cuando alguien entra o sale
  useEffect(() => onAuthStateChanged(auth, setUsuario), []);

  if (usuario === undefined) return null;
  if (!usuario) return <Autentificacion />;

  // key: al cambiar de cuenta, la app empieza de cero con los favoritos de esa cuenta
  return (
    <AppNavigator
      key={usuario.uid}
      userId={usuario.uid}
      correo={usuario.email}
      onCerrarSesion={() => signOut(auth)}
    />
  );
}
