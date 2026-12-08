import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, doc, getDoc, setDoc, collection, getDocs } from 'firebase/firestore';

let firebaseApp: any = null;
let firestoreDb: any = null;

try {
  // Configuração do Firebase via variáveis de ambiente.
  // Nunca commitar chaves: configure no painel do deploy ou no .env local.
  const firebaseConfig = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    appId: process.env.FIREBASE_APP_ID,
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  };

  if (!getApps().length) {
    firebaseApp = initializeApp(firebaseConfig);
  } else {
    firebaseApp = getApps()[0];
  }

  const databaseId = process.env.FIREBASE_DATABASE_ID;
  if (databaseId) {
    firestoreDb = getFirestore(firebaseApp, databaseId);
  } else {
    firestoreDb = getFirestore(firebaseApp);
  }
  console.log('[Firebase] Initialized Firestore successfully with databaseId:', databaseId || 'default');
} catch (err) {
  console.error('[Firebase] Failed to initialize Firebase:', err);
}

export { firebaseApp, firestoreDb };
