import React from 'react';
import {
  Box,
  Container,
  Stack,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Button,
  Rating,
  Dialog,
  IconButton,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined';
import CloseIcon from '@mui/icons-material/Close';
import ProductDetails from './ProductDetails';


export default function Main() {
  const theme = useTheme();
  const [alignment, setAlignment] = React.useState('left');

  const handleAlignment = (event, newAlignment) => {
    if (newAlignment !== null) {
      setAlignment(newAlignment);
    }
  };

  // Product List
  const products = [
    {
      id: 'aaa',
      category: 'Car Parts',
      title: 'Brake Pads',
      price: 150,
      image: 'https://m.media-amazon.com/images/I/710L+EJ5XRL.jpg',
    },
    {
      id: 'bbb',
      category: 'Car Accessories',
      title: 'Seat Cover',
      price: 200,
      image: 'https://m.media-amazon.com/images/I/81QonsMl7tL.jpg',
    },
    {
      id: 'ccc',
      category: 'Car Parts',
      title: 'Air Filter',
      price: 120,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKcf0yhhvcI-awtLAjhbmEIil0nGLC4tP46A&s',
    },
  ];

  // Filter Logic
  const filteredProducts =
    alignment === 'left'
      ? products
      : products.filter(
          (product) =>
            (alignment === 'center' && product.category === 'Car Parts') ||
            (alignment === 'right' && product.category === 'Car Accessories')
        );

        const [open, setOpen] = React.useState(false);

        const handleClickOpen = () => {
          setOpen(true);
        };
      
        const handleClose = () => {
          setOpen(false);
        };

  return (
    <Container sx={{ py: 9 }}>
      <Stack
        spacing={2}
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        gap={3}
      >
        <Box>
          <Typography variant="h6">Selected Products</Typography>
          <Typography fontWeight={300} variant="body1">
            Car Parts and accessories
          </Typography>
        </Box>

        <ToggleButtonGroup
          color="error"
          value={alignment}
          exclusive
          onChange={handleAlignment}
          aria-label="text alignment"
          sx={{
            '.Mui-selected': {
              border: '1px solid rgba(233,69,96,0.5) !important',
              color: '#e94560',
              backgroundColor: 'initial',
            },
          }}
        >
          <ToggleButton
            sx={{ color: theme.palette.text.primary }}
            value="left"
            aria-label="all products"
          >
            All Products
          </ToggleButton>
          <ToggleButton
            sx={{
              mx: '16px !important',
              color: theme.palette.text.primary,
            }}
            value="center"
            aria-label="car parts"
          >
            Car Parts
          </ToggleButton>
          <ToggleButton
            sx={{ color: theme.palette.text.primary }}
            value="right"
            aria-label="car accessories"
          >
            Car Accessories
          </ToggleButton>
        </ToggleButtonGroup>
      </Stack>

      <Stack
        direction="row"
        flexWrap="wrap"
        justifyContent="space-between"
        gap={3}
        sx={{ mt: 4 }}
      >
        {filteredProducts.map((item) => (
        <Card key={item.id} sx={{ maxWidth: 345, mt: 6, ":hover .MuiCardMedia-root" : {rotate:"1deg", scale:"1.1", transition:"0.2s"} }}>
            <CardMedia
            component="img"
            alt={item.title}
            height="200"
            image={item.image}
            />
            <CardContent>
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Typography gutterBottom variant="h6" component="div">
                {item.title}
                </Typography>
                <Typography variant="subtitle1">e£ {item.price}</Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga
                impedit sequi maiores.
            </Typography>
            </CardContent>
            <CardActions sx={{ justifyContent: 'space-between' }}>
            <Button sx={{ textTransform: 'capitalize' }} size="small" onClick={handleClickOpen}>
                <AddShoppingCartOutlinedIcon sx={{ mr: 1 }} fontSize="small" />
                Add to cart
            </Button>
            <Rating name="read-only" value={5} readOnly />
            </CardActions>
        </Card>
        ))}
    </Stack>

    <Dialog
    sx={{".MuiPaper-root" : {minWidth: {xs:"100%", md: 800}}}}
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
    <IconButton sx={{ ":hover" : {rotate: "180deg", color:"red",transition:"0.3s"}, position:"absolute", top: 0, right: 0}} onClick={handleClose}>
        <CloseIcon />
    </IconButton>

    <ProductDetails />


      </Dialog>


  




    </Container>
);
}
