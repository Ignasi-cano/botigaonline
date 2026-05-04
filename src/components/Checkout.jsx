import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Paper,
  Box,
  Divider,
  List,
  ListItem,
  ListItemText,
  CircularProgress
} from '@mui/material';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardNumberElement, CardExpiryElement, CardCvcElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useCart } from '../context/CartContext';

// Inicialització de Stripe fora del component per evitar reinicialitzacions
const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY);

const CheckoutForm = () => {
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const { productesCarret, calcularTotal, buidarCarret } = useCart();
  
  const [formData, setFormData] = useState({
    nomComplet: '',
    email: '',
    telefon: '',
    adreca: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState(null);

  if (productesCarret.length === 0 && !isProcessing) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom>
          No tens cap producte a punt per comprar.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/')} sx={{ mt: 2 }}>
          Tornar a la botiga
        </Button>
      </Container>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validarFormulari = () => {
    const nousErrors = {};
    if (!formData.nomComplet.trim()) nousErrors.nomComplet = "El nom és obligatori.";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) nousErrors.email = "L'email és obligatori.";
    else if (!emailRegex.test(formData.email)) nousErrors.email = "Format d'email no vàlid.";
    
    const telefonRegex = /^[0-9]{9,15}$/;
    if (!formData.telefon) nousErrors.telefon = "El telèfon és obligatori.";
    else if (!telefonRegex.test(formData.telefon)) nousErrors.telefon = "Només números (9-15 dígits).";
    
    if (!formData.adreca.trim()) nousErrors.adreca = "L'adreça és obligatòria.";

    setErrors(nousErrors);
    return Object.keys(nousErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validarFormulari()) return;
    if (!stripe || !elements) return; // Stripe no s'ha carregat encara

    setIsProcessing(true);
    setPaymentError(null);

    const cardNumberElement = elements.getElement(CardNumberElement);

    // Com que és una "simulació" sense backend, fem servir createPaymentMethod
    // per validar que la targeta introduïda tingui bon format de Stripe.
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardNumberElement,
      billing_details: {
        name: formData.nomComplet,
        email: formData.email,
        phone: formData.telefon
      },
    });

    if (error) {
      setPaymentError(error.message);
      setIsProcessing(false);
    } else {
      // Guardem temporalment les dades per passar-les a la pantalla de confirmació
      const dadesComanda = {
        productes: [...productesCarret],
        total: calcularTotal() + (productesCarret.length > 0 ? 5.00 : 0)
      };

      // Simulació d'espera del servidor de 2 segons
      setTimeout(() => {
        setIsProcessing(false);
        buidarCarret(); // Buidem el carret automàticament tal com demana l'exercici
        navigate('/confirmacio', { state: { comanda: dadesComanda } });
      }, 2000);
    }
  };

  const subtotal = calcularTotal();
  const enviament = productesCarret.length > 0 ? 5.00 : 0;
  const total = subtotal + enviament;

  // Estils per al camp de targeta de Stripe
  const cardElementOptions = {
    iconStyle: 'solid',
    style: {
      base: {
        fontSize: '16px',
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        color: '#333',
        '::placeholder': { 
          color: '#888',
        }
      },
      invalid: { 
        color: '#d32f2f',
        iconColor: '#d32f2f' 
      },
    },
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
        Finalitzar Compra
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={7}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
              Dades i Pagament Seguro
            </Typography>
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <TextField fullWidth label="Nom complet" name="nomComplet" value={formData.nomComplet} onChange={handleChange} error={!!errors.nomComplet} helperText={errors.nomComplet} required disabled={isProcessing} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Email" name="email" type="email" value={formData.email} onChange={handleChange} error={!!errors.email} helperText={errors.email} required disabled={isProcessing} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Telèfon" name="telefon" value={formData.telefon} onChange={handleChange} error={!!errors.telefon} helperText={errors.telefon} required disabled={isProcessing} />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Adreça de lliurament" name="adreca" multiline rows={2} value={formData.adreca} onChange={handleChange} error={!!errors.adreca} helperText={errors.adreca} required disabled={isProcessing} />
                </Grid>
                
                {/* Zona de pagament amb Stripe */}
                <Grid item xs={12}>
                  <Divider sx={{ my: 2 }} />
                  <Box sx={{ p: 3, border: '1px solid #e0e0e0', borderRadius: 2, bgcolor: '#fdfdfd' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                      {/* Número de targeta */}
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          NÚMERO DE LA TARGETA
                        </Typography>
                        <Box sx={{ p: 1.5, border: '1px solid #ccc', borderRadius: 1, bgcolor: '#fff', '&:hover': { borderColor: '#212121' }, transition: 'border-color 0.2s', minHeight: '50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                          <CardNumberElement options={cardElementOptions} />
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
                        {/* Caducitat */}
                        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            CADUCITAT
                          </Typography>
                          <Box sx={{ p: 1.5, border: '1px solid #ccc', borderRadius: 1, bgcolor: '#fff', '&:hover': { borderColor: '#212121' }, transition: 'border-color 0.2s', minHeight: '50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <CardExpiryElement options={cardElementOptions} />
                          </Box>
                        </Box>

                        {/* CVV */}
                        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            CVV
                          </Typography>
                          <Box sx={{ p: 1.5, border: '1px solid #ccc', borderRadius: 1, bgcolor: '#fff', '&:hover': { borderColor: '#212121' }, transition: 'border-color 0.2s', minHeight: '50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <CardCvcElement options={cardElementOptions} />
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                  {paymentError && (
                    <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                      {paymentError}
                    </Typography>
                  )}
                </Grid>

                <Grid item xs={12}>
                  <Button 
                    type="submit" 
                    variant="contained" 
                    color="primary" 
                    size="large" 
                    fullWidth
                    disabled={!stripe || isProcessing}
                    sx={{ py: 1.5, mt: 2, fontSize: '1.1rem' }}
                  >
                    {isProcessing ? <CircularProgress size={24} color="inherit" /> : `Pagar ${total.toFixed(2)} €`}
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 2, bgcolor: '#f8f9fa' }}>
            <Typography variant="h6" gutterBottom>Resum de la Comanda</Typography>
            <Divider sx={{ mb: 2 }} />
            <List disablePadding>
              {productesCarret.map((item) => (
                <ListItem key={item.id} sx={{ py: 1, px: 0 }}>
                  <ListItemText primary={item.nom || item.name} secondary={`Quantitat: ${item.quantity}`} />
                  <Typography variant="body2" fontWeight="bold">
                    {((item.preu || item.price) * item.quantity).toFixed(2)} €
                  </Typography>
                </ListItem>
              ))}
            </List>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="subtitle1">Subtotal</Typography>
              <Typography variant="subtitle1">{subtotal.toFixed(2)} €</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="subtitle1">Enviament</Typography>
              <Typography variant="subtitle1">{enviament.toFixed(2)} €</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h5" fontWeight="bold">Total</Typography>
              <Typography variant="h5" fontWeight="bold" color="primary">{total.toFixed(2)} €</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

// Component pare que embolcalla el CheckoutForm amb el proveïdor de Stripe
const Checkout = () => {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
};

export default Checkout;
