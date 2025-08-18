import { Box, Button, Stack, Typography } from '@mui/material';
import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined';
import { Add } from '@mui/icons-material';

export default function ProductDetails() {
  const images = [
    'https://m.media-amazon.com/images/I/710L+EJ5XRL.jpg',
    'https://m.media-amazon.com/images/I/710L+EJ5XRL.jpg',
  ];

  return (
    <Box sx={{ display: 'flex', gap: 4, mt: 8, flexDirection: { xs: 'column', sm: 'row' } }}>
      {/* Product Image */}
      <Box>
        <img
          src="https://m.media-amazon.com/images/I/710L+EJ5XRL.jpg"
          alt="Product"
          style={{ width: 300, borderRadius: 8 }}
        />
      </Box>

      {/* Product Info */}
      <Box sx={{textAlign: {xs: 'center', sm: 'left'}}}>
        <Typography variant="h5" fontWeight="bold">
          Headlight
        </Typography>

        <Typography my={1} fontSize={22} color="crimson" variant="h6">
          e£ 100
        </Typography>

        <Typography variant="body1" sx={{ maxWidth: 500 }}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit
          asperiores reiciendis incidunt vero perspiciatis mollitia.
        </Typography>

        {/* Thumbnail Images */}
        <Stack sx={{justifyContent: {xs:"center", sm:"left"}}} direction="row" gap={1} my={2}>
          {images.map((item, index) => (
            <img
              key={index}
              src={item}
              alt={`Thumbnail ${index + 1}`}
              style={{ width: 90, height: 100, borderRadius: 4, cursor: 'pointer' }}
            />
          ))}
        </Stack>

        <Button sx={{textTransform: 'capitalize', mb:{xs:1,sm:0}}} variant="contained">
            <AddShoppingCartOutlinedIcon sx={{ mr: 1 }} fontSize="small" />
            Buy Now!

        </Button>
      </Box>
    </Box>
  );
}
