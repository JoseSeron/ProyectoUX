import { initializeApp } from 'firebase/app';
import { Platform } from 'react-native';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
    apiKey: "AIzaSyC6feVdT_VNpU_orYTKJHtoS7iXe0CRkMA",
  authDomain: "proyectoux-1fc25.firebaseapp.com",
  projectId: "proyectoux-1fc25",
  storageBucket: "proyectoux-1fc25.firebasestorage.app",
  messagingSenderId: "400706881062",
  appId: "1:400706881062:web:802833db7ff86562d208e7",
  measurementId: "G-8DYSZ5HC4B"
};

const app = initializeApp(firebaseConfig);

// getReactNativePersistence solo existe en el celular; en el navegador se usa getAuth
export const auth =
  Platform.OS === 'web'
    ? getAuth(app)
    : initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      });
