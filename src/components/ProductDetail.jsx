import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Paper, 
  IconButton,
  Divider,
  Typography,
  Button,
  CircularProgress,
  Alert
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

import { useCart } from '../context/CartContext';
import { obtenirProductePerId } from '../services/productsService';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { afegirAlCarret } = useCart();
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [carregant, setCarregant] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const carregarProducte = async () => {
      try {
        setCarregant(true);
        const dades = await obtenirProductePerId(id);
        setProduct(dades);
      } catch (err) {
        setError('No s\'ha pogut trobar el producte sol·licitat.');
      } finally {
        setCarregant(false);
      }
    };

    carregarProducte();
  }, [id]);

  if (carregant) {
    return (
      <Container maxWidth="lg" sx={{ py: 10, textAlign: 'center' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Carregant detalls del producte...</Typography>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <Alert severity="error" sx={{ mb: 4 }}>
          {error || "Producte no trobat"}
        </Alert>
        <Button onClick={() => navigate('/')} variant="contained">
          Tornar a l'inici
        </Button>
      </Container>
    );
  }

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    afegirAlCarret(product, quantity);
    alert(`S'han afegit ${quantity} unitat(s) de "${product.nom || product.name}" al carret!`);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Botó per tornar enrere */}
      <Button 
        startIcon={<ArrowBackIcon />} 
        onClick={() => navigate('/')}
        sx={{ mb: 4 }}
      >
        Tornar al catàleg
      </Button>

      <Paper elevation={2} sx={{ p: { xs: 3, md: 5 }, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: { xs: 4, md: 8 } }}>
          
          {/* Columna Imatge (Esquerra) */}
          <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
            <Box 
              component="img"
              src={product.imatge || product.image}
              alt={product.nom || product.name}
              sx={{
                width: '100%',
                maxWidth: '500px',
                height: 'auto',
                objectFit: 'cover',
                borderRadius: 2,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
            />
          </Box>

          {/* Columna Detalls (Dreta) */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold' }}>
              {product.nom || product.name}
            </Typography>
            
            <Typography variant="body1" paragraph sx={{ mt: 2, fontSize: '1.1rem', lineHeight: 1.8, color: 'text.secondary' }}>
              {product.descripcio || product.description}
            </Typography>

            {/* Si tenim categoria o stock els mostrem com extra */}
            {(product.categoria || product.stock !== undefined) && (
              <Box sx={{ mb: 2, display: 'flex', gap: 2 }}>
                {product.categoria && (
                   <Typography variant="body2" sx={{ bgcolor: 'primary.light', color: 'primary.contrastText', px: 2, py: 0.5, borderRadius: 1 }}>
                     Categoria: {product.categoria}
                   </Typography>
                )}
                {product.stock !== undefined && (
                   <Typography variant="body2" sx={{ bgcolor: product.stock > 0 ? 'success.light' : 'error.light', color: '#fff', px: 2, py: 0.5, borderRadius: 1 }}>
                     Stock: {product.stock}
                   </Typography>
                )}
              </Box>
            )}

            <Divider sx={{ my: 3 }} />

            <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold', mb: 4 }}>
              Preu: {(product.preu || product.price).toFixed(2)} €
            </Typography>

            {/* Selector de quantitat */}
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
              <Typography variant="subtitle1" sx={{ mr: 2, fontWeight: 'bold' }}>
                Quantitat:
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: 1 }}>
                <IconButton onClick={handleDecrement} disabled={quantity <= 1} color="primary">
                  <RemoveIcon />
                </IconButton>
                <Typography sx={{ px: 3, fontWeight: 'bold' }}>
                  {quantity}
                </Typography>
                <IconButton onClick={handleIncrement} color="primary" disabled={product.stock && quantity >= product.stock}>
                  <AddIcon />
                </IconButton>
              </Box>
            </Box>

            {/* Botó afegir al carret */}
            <Button 
              variant="contained" 
              size="large"
              startIcon={<ShoppingCartIcon />}
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              sx={{ py: 1.5, fontSize: '1.1rem', alignSelf: 'flex-start', px: 4 }}
            >
              {product.stock === 0 ? "ESGOTAT" : "AFEGIR AL CARRET"}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default ProductDetail;
