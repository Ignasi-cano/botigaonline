import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline, Box } from '@mui/material';
import { CartProvider } from './context/CartContext';

import NavBar from './components/NavBar';
import ProductCatalog from './components/ProductCatalog';
import ProductDetail from './components/ProductDetail';
import ShoppingCart from './components/ShoppingCart';
import Checkout from './components/Checkout';
import Confirmation from './components/Confirmation';
import './App.css';

// Creació d'un tema bàsic per a la botiga
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Blau tecnològic
    },
    secondary: {
      main: '#ff4081',
    },
    background: {
      default: '#f5f7fa', // Fons gris clar per ressaltar les targetes blanques
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <CartProvider>
        <Router>
          <Box className="App" sx={{ minHeight: '100vh' }}>
            {/* Barra de navegació (comuna a totes les rutes) */}
            <NavBar />
            
            {/* Rutes de l'aplicació */}
            <Routes>
              <Route path="/" element={<ProductCatalog />} />
              <Route path="/producte/:id" element={<ProductDetail />} />
              <Route path="/carret" element={<ShoppingCart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/confirmacio" element={<Confirmation />} />
            </Routes>
          </Box>
        </Router>
      </CartProvider>
    </ThemeProvider>
  );
}

export default App;
