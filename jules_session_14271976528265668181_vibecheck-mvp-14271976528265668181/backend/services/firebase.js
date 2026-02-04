const admin = require('firebase-admin');

// In a real scenario, you would provide the service account key.
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT ? 
  JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT) : null;

let db = null;

if (serviceAccount) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
  db = admin.firestore();
} else {
  console.log('Firebase Admin not initialized - missing service account. Using mock mode.');
}

const getUserPreferences = async (userId) => {
  if (!db) return { streamingServices: ['Netflix', 'Amazon Prime', 'Disney+'] };
  
  try {
    const doc = await db.collection('userPreferences').doc(userId).get();
    return doc.exists ? doc.data() : { streamingServices: [] };
  } catch (error) {
    console.error('Firestore error:', error);
    return { streamingServices: ['Netflix'] };
  }
};

const saveUserPreferences = async (userId, prefs) => {
  if (!db) return true;
  await db.collection('userPreferences').doc(userId).set(prefs, { merge: true });
  return true;
};

module.exports = { getUserPreferences, saveUserPreferences, admin, db };
