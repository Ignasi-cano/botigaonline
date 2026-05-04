import React, { useState, useEffect } from 'react';
import { 
  Typography, 
  Container, 
  Box, 
  CircularProgress, 
  Alert 
} from '@mui/material';
import ProductCard from './ProductCard';
import ComputerIcon from '@mui/icons-material/Computer';
import { obtenirProductes } from '../services/productsService';

const ProductCatalog = () => {
  const [productes, setProductes] = useState([]);
  const [carregant, setCarregant] = useState(true);
  const [error, setError] = useState(null);

  // Carreguem els productes un cop el component es munta
  useEffect(() => {
    const carregarDades = async () => {
      try {
        setCarregant(true);
        const dades = await obtenirProductes();
        setProductes(dades);
      } catch (err) {
        setError('Hi ha hagut un problema en connectar amb la base de dades.');
      } finally {
        setCarregant(false);
      }
    };

    carregarDades();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, gap: 2 }}>
        <ComputerIcon color="primary" sx={{ fontSize: 40 }} />
        <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold' }}>
          TechStore
        </Typography>
      </Box>
      
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
        Explora la nostra selecció dels millors ordinadors i equips per a professionals i gamers.
      </Typography>

      {/* Gestió d'estats: Càrrega i Error */}
      {carregant && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
          <CircularProgress />
          <Typography sx={{ ml: 2, mt: 1 }}>Carregant catàleg...</Typography>
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 4 }}>
          {error}
        </Alert>
      )}

      {/* Llista de productes des de Firebase */}
      {!carregant && !error && (
        <Box 
          sx={{ 
            display: 'grid', 
            gridTemplateColumns: { 
              xs: '1fr', 
              sm: 'repeat(2, 1fr)', 
              md: 'repeat(3, 1fr)', 
              lg: 'repeat(4, 1fr)' 
            }, 
            gap: 4 
          }}
        >
          {productes.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {productes.length === 0 && (
            <Typography align="center" variant="h6" color="text.secondary" sx={{ mt: 5, gridColumn: '1 / -1' }}>
              No s'han trobat productes a la base de dades.
            </Typography>
          )}
        </Box>
      )}
    </Container>
  );
};

export default ProductCatalog;
