// src/utils/seedProducts.js
// ATENCIÓ: Aquest arxiu és un script temporal que s'executa només una vegada 
// per omplir la base de dades amb productes de mostra.

import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase.js';

const mockProductsData = [
  {
    nom: 'Portàtil ProBook X15',
    descripcio: 'Portàtil d\'alt rendiment per a professionals amb processador i7, 16GB de RAM i 512GB SSD. Perfecte per a disseny gràfic i programació.',
    preu: 1299.99,
    imatge: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=400&q=80',
    categoria: 'Portàtils',
    stock: 15
  },
  {
    nom: 'PC de Sobretaula Gaming XT',
    descripcio: 'Equip gaming extrem amb gràfica RTX 4080, processador i9 d\'última generació i refrigeració líquida personalitzada per mantenir temperatures òptimes.',
    preu: 1899.00,
    imatge: 'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=400&q=80',
    categoria: 'Sobremesa',
    stock: 5
  },
  {
    nom: 'Ultrabook Air 13"',
    descripcio: 'Lleuger, prim i amb una bateria que dura fins a 18 hores. La millor opció per a estudiants o professionals que viatgen constantment.',
    preu: 999.50,
    imatge: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
    categoria: 'Portàtils',
    stock: 22
  },
  {
    nom: 'Monitor UltraWide 34"',
    descripcio: 'Monitor corb de 34 polzades amb resolució 4K, tecnologia IPS i taxa de refresc de 144Hz. Ideal tant per treballar com per jugar.',
    preu: 550.00,
    imatge: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=400&q=80',
    categoria: 'Perifèrics',
    stock: 8
  },
  {
    nom: 'Mini PC Office Nano',
    descripcio: 'Ordinador ultra-compacte per a tasques d\'ofimàtica. Ocupa menys que un llibre i ofereix un rendiment fluid per a fulls de càlcul i navegació.',
    preu: 450.00,
    imatge: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=400&q=80',
    categoria: 'Sobremesa',
    stock: 30
  },
  {
    nom: 'Portàtil Econòmic Basic 15',
    descripcio: 'El portàtil assequible ideal per a tasques bàsiques, processament de textos, correu i navegació per internet. Pantalla HD de 15.6 polzades.',
    preu: 349.99,
    imatge: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=400&q=80',
    categoria: 'Portàtils',
    stock: 45
  },
  {
    nom: 'Workstation Tower Pro',
    descripcio: 'Estació de treball dissenyada per a modelatge 3D pesat, intel·ligència artificial i càlculs complexos. Equipat amb gràfica Quadro i 64GB de RAM.',
    preu: 3500.00,
    imatge: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=400&q=80',
    categoria: 'Estacions de Treball',
    stock: 2
  },
  {
    nom: 'Portàtil Convertible 2-en-1',
    descripcio: 'Fes-lo servir com a portàtil o tauleta plegant la pantalla 360 graus. Inclou un llapis tàctil sensible a la pressió perfecte per a il·lustradors.',
    preu: 850.00,
    imatge: 'https://images.unsplash.com/photo-1504707748692-419802cf939d?auto=format&fit=crop&w=400&q=80',
    categoria: 'Convertibles',
    stock: 12
  },
  {
    nom: 'Teclat Mecànic RGB',
    descripcio: 'Teclat amb interruptors mecànics tàctils, retroil·luminació RGB programable tecla per tecla i xassís d\'alumini raspallat.',
    preu: 129.99,
    imatge: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=400&q=80',
    categoria: 'Perifèrics',
    stock: 50
  },
  {
    nom: 'Ratolí Inalàmbric Ergonòmic',
    descripcio: 'Ratolí dissenyat per reduir la fatiga de la mà i el braç. Sensor de precisió de fins a 16000 DPI i connexió de baixa latència.',
    preu: 79.50,
    imatge: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=400&q=80',
    categoria: 'Perifèrics',
    stock: 35
  }
];

export const seedDatabase = async () => {
  try {
    const productsRef = collection(db, 'productes');
    console.log("Iniciant pujada de productes...");
    
    // Pugem els productes un a un
    for (const product of mockProductsData) {
      const docRef = await addDoc(productsRef, product);
      console.log(`Producte afegit amb ID: ${docRef.id} - ${product.nom}`);
    }
    
    console.log("✅ Pujada de dades completada amb èxit!");
    alert("Base de dades omplerta correctament!");
  } catch (error) {
    console.error("Error pujant els productes: ", error);
    alert("Error omplint la base de dades. Revisa la consola.");
  }
};
