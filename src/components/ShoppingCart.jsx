import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Paper, 
  Divider,
  IconButton
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { useCart } from '../context/CartContext';

const ShoppingCart = () => {
  const navigate = useNavigate();
  const { 
    productesCarret, 
    modificarQuantitat, 
    eliminarDelCarret, 
    calcularTotal
  } = useCart();

  const subtotal = calcularTotal();
  const enviament = productesCarret.length > 0 ? 5.00 : 0;
  const total = subtotal + enviament;

  const handleCheckout = () => {
    // Podem passar el cost total incloent l'enviament via l'estat del router si fos necessari
    navigate('/checkout');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, gap: 2 }}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/')}>
          Inici
        </Button>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', flexGrow: 1 }}>
          EL MEU CARRET
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 4 }}>
        
        {/* Llista de Productes */}
        <Box sx={{ flex: { xs: '1 1 auto', md: '0 0 65%' }, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {productesCarret.length === 0 ? (
            <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 3 }}>
              <Typography variant="h6" color="text.secondary">
                El teu carret està buit actualment.
              </Typography>
              <Button variant="contained" onClick={() => navigate('/')} sx={{ mt: 3 }}>
                Veure productes
              </Button>
            </Paper>
          ) : (
            productesCarret.map((item) => (
              <Paper key={item.id} elevation={2} sx={{ p: 2, borderRadius: 2, display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                
                {/* Imatge */}
                <Box 
                  component="img" 
                  src={item.imatge || item.image} 
                  alt={item.nom || item.name} 
                  sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1 }}
                />
                
                {/* Informació */}
                <Box sx={{ flexGrow: 1, minWidth: '150px' }}>
                  <Typography variant="subtitle1" fontWeight="bold">{item.nom || item.name}</Typography>
                  <Typography color="text.secondary" variant="body2">
                    Preu unitari: {(item.preu || item.price).toFixed(2)} €
                  </Typography>
                </Box>

                {/* Controls de quantitat */}
                <Box sx={{ display: 'flex', alignItems: 'center', border: '1px solid #e0e0e0', borderRadius: 1, bgcolor: '#f9f9f9' }}>
                  <IconButton 
                    size="small" 
                    onClick={() => modificarQuantitat(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography sx={{ px: 2, fontWeight: 'bold', minWidth: '20px', textAlign: 'center' }}>
                    {item.quantity}
                  </Typography>
                  <IconButton 
                    size="small" 
                    onClick={() => modificarQuantitat(item.id, item.quantity + 1)}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Box>

                {/* Subtotal Item i Botó eliminar */}
                <Box sx={{ display: 'flex', alignItems: 'center', minWidth: '120px', justifyContent: 'flex-end', gap: 2 }}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {((item.preu || item.price) * item.quantity).toFixed(2)} €
                  </Typography>
                  <IconButton color="error" onClick={() => eliminarDelCarret(item.id)} size="small" sx={{ bgcolor: '#ffebee' }}>
                    <DeleteIcon />
                  </IconButton>
                </Box>

              </Paper>
            ))
          )}
        </Box>

        {/* Caixa de Resum */}
        <Box sx={{ flex: { xs: '1 1 auto', md: '0 0 30%' } }}>
          <Paper elevation={4} sx={{ p: 4, borderRadius: 3, position: 'sticky', top: '20px', bgcolor: '#fcfcfc' }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ mb: 3 }}>
              RESUM DE LA COMANDA
            </Typography>
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography color="text.secondary">Subtotal:</Typography>
              <Typography fontWeight="bold">{subtotal.toFixed(2)} €</Typography>
            </Box>
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography color="text.secondary">Enviament:</Typography>
              <Typography fontWeight="bold">{enviament.toFixed(2)} €</Typography>
            </Box>
            
            <Divider sx={{ my: 3 }} />
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
              <Typography variant="h5" fontWeight="bold">TOTAL:</Typography>
              <Typography variant="h5" fontWeight="bold" color="primary">{total.toFixed(2)} €</Typography>
            </Box>
            
            <Button 
              fullWidth 
              variant="contained" 
              color="primary" 
              size="large" 
              onClick={handleCheckout} 
              disabled={productesCarret.length === 0}
              sx={{ py: 1.5, fontSize: '1.1rem', fontWeight: 'bold' }}
            >
              FINALITZAR COMPRA
            </Button>
          </Paper>
        </Box>

      </Box>
    </Container>
  );
};

export default ShoppingCart;
