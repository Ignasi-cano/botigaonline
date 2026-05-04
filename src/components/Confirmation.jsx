import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Container, 
  Paper, 
  Typography, 
  Box, 
  Button, 
  Divider, 
  List, 
  ListItem, 
  ListItemText 
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Confirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [orderId, setOrderId] = useState('');

  // Recuperem les dades que ens ha passat Checkout mitjançant l'enrutador
  const comandaInfo = location.state?.comanda;

  useEffect(() => {
    // Si algú entra directament a la URL sense haver comprat res, el fem fora
    if (!comandaInfo) {
      navigate('/');
      return;
    }

    // Generem un número de comanda aleatori simulador
    const numeroAleatori = Math.floor(100000 + Math.random() * 900000);
    setOrderId(`CMD-${numeroAleatori}`);
  }, [comandaInfo, navigate]);

  if (!comandaInfo) return null;

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Paper elevation={4} sx={{ p: { xs: 3, md: 6 }, borderRadius: 3, textAlign: 'center' }}>
        
        <CheckCircleIcon color="success" sx={{ fontSize: 80, mb: 2 }} />
        
        <Typography variant="h4" gutterBottom fontWeight="bold" color="success.main">
          Pagament Completat!
        </Typography>
        
        <Typography variant="h6" color="text.secondary" gutterBottom>
          Gràcies per la teva compra. La teva comanda s'ha processat correctament.
        </Typography>

        <Box sx={{ my: 4, p: 3, bgcolor: '#f5f7fa', borderRadius: 2 }}>
          <Typography variant="subtitle1" color="text.secondary">
            NÚMERO DE COMANDA
          </Typography>
          <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
            {orderId}
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <Typography variant="h6" align="left" gutterBottom>
            Resum dels Articles:
          </Typography>
          
          <List disablePadding>
            {comandaInfo.productes.map((item) => (
              <ListItem key={item.id} sx={{ py: 1, px: 0 }}>
                <ListItemText 
                  primary={<Typography fontWeight="medium">{item.nom || item.name}</Typography>} 
                  secondary={`Quantitat: ${item.quantity}`} 
                />
                <Typography variant="body1">
                  {((item.preu || item.price) * item.quantity).toFixed(2)} €
                </Typography>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
            <Typography variant="h6" fontWeight="bold">
              Total Pagat:
            </Typography>
            <Typography variant="h6" fontWeight="bold" color="primary">
              {comandaInfo.total.toFixed(2)} €
            </Typography>
          </Box>
        </Box>

        <Button 
          variant="contained" 
          size="large" 
          onClick={() => navigate('/')}
          sx={{ mt: 2, px: 4, py: 1.5, borderRadius: 2 }}
        >
          Tornar a la Botiga
        </Button>
      </Paper>
    </Container>
  );
};

export default Confirmation;
