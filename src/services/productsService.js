import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

// Referència a la col·lecció 'productes' de la nostra base de dades
const getProductsRef = () => collection(db, 'productes');

/**
 * Obté tots els productes de Firestore.
 * @returns {Promise<Array>} Llista de productes
 */
export const obtenirProductes = async () => {
  try {
    const productsRef = getProductsRef();
    const snapshot = await getDocs(productsRef);
    
    // Mapegem els documents de Firebase al format que espera React
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error("Error obtenint els productes:", error);
    throw error; // Propaguem l'error perquè el component el gestioni
  }
};

/**
 * Obté un únic producte per la seva ID.
 * @param {string} id - L'identificador del producte a Firestore
 * @returns {Promise<Object>} Objecte del producte
 */
export const obtenirProductePerId = async (id) => {
  try {
    const productRef = doc(db, 'productes', id);
    const productSnap = await getDoc(productRef);

    if (productSnap.exists()) {
      return {
        id: productSnap.id,
        ...productSnap.data()
      };
    } else {
      throw new Error("El producte no existeix");
    }
  } catch (error) {
    console.error(`Error obtenint el producte amb id ${id}:`, error);
    throw error;
  }
};
