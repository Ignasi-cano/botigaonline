import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  CardActionArea
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { afegirAlCarret } = useCart();

  const handleProductClick = () => {
    navigate(`/producte/${product.id}`);
  };

  const handleAddToCartClick = (e) => {
    e.stopPropagation(); // Evitem que cliqui la targeta sencera
    afegirAlCarret(product);
  };

  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        transition: 'transform 0.2s',
        '&:hover': {
          transform: 'scale(1.02)',
          boxShadow: 4
        }
      }}
    >
      <CardActionArea onClick={handleProductClick} sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <CardMedia
          component="img"
          height="200"
          image={product.imatge || product.image}
          alt={product.nom || product.name}
          sx={{ objectFit: 'cover', width: '100%' }}
        />
        <CardContent sx={{ flexGrow: 1, width: '100%' }}>
          <Typography gutterBottom variant="h6" component="h2" sx={{ fontWeight: 'bold' }}>
            {product.nom || product.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {product.descripcio || product.description}
          </Typography>
          <Typography variant="h5" color="primary" sx={{ fontWeight: 'bold' }}>
            {product.preu || product.price} €
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions sx={{ p: 2, pt: 0, justifyContent: 'space-between', width: '100%' }}>
        <Button 
          variant="outlined" 
          startIcon={<VisibilityIcon />}
          onClick={handleProductClick}
        >
          Detalls
        </Button>
        <Button 
          variant="contained" 
          startIcon={<ShoppingCartIcon />}
          onClick={handleAddToCartClick}
        >
          Afegir
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
