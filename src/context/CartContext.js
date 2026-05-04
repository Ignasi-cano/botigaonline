import React, { createContext, useState, useContext, useEffect } from 'react';

// 1. Creem el context
const CartContext = createContext();

// 2. Creem un hook personalitzat per fer-ho més fàcil d'utilitzar
export const useCart = () => {
  return useContext(CartContext);
};

// 3. Creem el Provider que embolcallarà la nostra aplicació
export const CartProvider = ({ children }) => {
  // Inicialitzem l'estat llegint del localStorage si existeix
  const [productesCarret, setProductesCarret] = useState(() => {
    const savedCart = localStorage.getItem('techstore_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Guardem al localStorage cada vegada que el carret canvia
  useEffect(() => {
    localStorage.setItem('techstore_cart', JSON.stringify(productesCarret));
  }, [productesCarret]);

  // Funcions de gestió
  const afegirAlCarret = (producte, quantitat = 1) => {
    setProductesCarret(prev => {
      const existing = prev.find(item => item.id === producte.id);
      if (existing) {
        return prev.map(item => 
          item.id === producte.id 
            ? { ...item, quantity: item.quantity + quantitat }
            : item
        );
      }
      return [...prev, { ...producte, quantity: quantitat }];
    });
  };

  const modificarQuantitat = (producteId, quantitat) => {
    if (quantitat < 1) return;
    setProductesCarret(prev => 
      prev.map(item => 
        item.id === producteId ? { ...item, quantity: quantitat } : item
      )
    );
  };

  const eliminarDelCarret = (producteId) => {
    setProductesCarret(prev => prev.filter(item => item.id !== producteId));
  };

  const buidarCarret = () => {
    setProductesCarret([]);
  };

  const calcularTotal = () => {
    return productesCarret.reduce((acc, item) => {
      const itemPrice = item.preu || item.price || 0;
      return acc + (itemPrice * item.quantity);
    }, 0);
  };

  // Calcular la quantitat d'elements per mostrar al numeret vermell (Badge)
  const quantitatTotalCarret = productesCarret.reduce((acc, item) => acc + item.quantity, 0);

  // El valor que compartirem amb tota l'aplicació
  const value = {
    productesCarret,
    quantitatTotalCarret,
    afegirAlCarret,
    modificarQuantitat,
    eliminarDelCarret,
    buidarCarret,
    calcularTotal
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
