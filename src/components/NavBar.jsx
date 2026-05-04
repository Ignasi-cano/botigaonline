import React from 'react';
import { Link } from 'react-router-dom';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Badge, 
  IconButton,
  Box 
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ComputerIcon from '@mui/icons-material/Computer';
import { useCart } from '../context/CartContext';

const NavBar = () => {
  // Ara agafem el compte directament del context amb el nou nom
  const { quantitatTotalCarret } = useCart();

  return (
    <AppBar position="static" color="primary" elevation={3} sx={{ mb: 4, bgcolor: 'primary.main' }}>
      <Toolbar>
        {/* Logo de la botiga (Enllaç a l'inici) */}
        <Box 
          component={Link} 
          to="/" 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            flexGrow: 1, 
            gap: 1, 
            textDecoration: 'none', 
            color: 'inherit' 
          }}
        >
          <ComputerIcon />
          <Typography variant="h6" component="div" sx={{ fontWeight: 'bold' }}>
            TechStore
          </Typography>
        </Box>

        {/* Enllaços de navegació */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button component={Link} to="/" color="inherit" sx={{ fontWeight: 'bold' }}>
            Inici
          </Button>
          
          <IconButton component={Link} to="/carret" color="inherit" aria-label="cart">
            <Badge badgeContent={quantitatTotalCarret} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
          
          <Button component={Link} to="/carret" color="inherit" sx={{ display: { xs: 'none', sm: 'block' } }}>
            Carret
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
