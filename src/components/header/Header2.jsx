import {
    Container,
    IconButton,
    Stack,
    Typography,
    useTheme
} from '@mui/material';
import { useState } from 'react';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { styled } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Badge from '@mui/material/Badge';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// Styled components
const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    flexGrow: 0.4,
    borderRadius: theme.shape.borderRadius,
    border: "1px solid #777",
    display: 'flex',
    alignItems: 'center',
    '&:hover': {
        border: "1px solid #333",
    },
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
        marginLeft: theme.spacing(3),
        width: '330px',
    },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: "#777"
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    width: '100%',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create('width'),
        [theme.breakpoints.up('sm')]: {
            width: '12ch',
            '&:focus': {
                width: '20ch',
            },
        },
    },
}));

const StyledBadge = styled(Badge)(({ theme }) => ({
    '& .MuiBadge-badge': {
        right: -3,
        top: 13,
        border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
        padding: '0 4px',
    },
}));

const options = [
    'All Categories',
    'Car parts',
    'Car Accessories',
    'Mechanics',
];

const Header2 = () => {
    const theme = useTheme(); // ✅ hook is now inside the component

    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const open = Boolean(anchorEl);

    const handleClickListItem = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuItemClick = (event, index) => {
        setSelectedIndex(index);
        setAnchorEl(null);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    return (
        <Container sx={{ my: 3, display: "flex", justifyContent: "space-between" }}>
            {/* Logo */}
            <Stack alignItems={"center"}>
                <ShoppingCartOutlinedIcon />
                <Typography variant='body2'>Tawfe2ya</Typography>
            </Stack>

            {/* Search bar with category menu */}
            <Search sx={{display:"flex", borderRadius: "22px" , justifyContent: "space-between"}}>
                <SearchIconWrapper>
                    <SearchIcon />
                </SearchIconWrapper>
                <StyledInputBase
                    placeholder="Search…"
                    inputProps={{ 'aria-label': 'search' }}
                />
                <List
                    component="nav"
                    sx={{
                        bgcolor: theme.palette.background.paper,
                        p: "0",
                        display: 'flex',
                        alignItems: 'center',
                        borderBottomRightRadius: 22,
                        borderTopRightRadius: 22,
                    }}
                >
                    <ListItemButton
                        id="category-button"
                        aria-haspopup="listbox"
                        aria-controls="category-menu"
                        aria-expanded={open ? 'true' : undefined}
                        onClick={handleClickListItem}
                        sx={{ p: 0, pl: 1 }}
                    >
                        <ListItemText
                            secondary={options[selectedIndex]}
                            sx={{ '& .MuiListItemText-secondary': { fontSize: '0.85rem' }, width: 95, textAlign: 'center' }}
                        />
                        <ExpandMoreIcon sx={{ fontSize: "16px" }} />
                    </ListItemButton>
                </List>
                <Menu
                    id="category-menu"
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    slotProps={{
                        list: {
                            'aria-labelledby': 'category-button',
                            role: 'listbox',
                        },
                    }}
                >
                    {options.map((option, index) => (
                        <MenuItem
                        sx={{fontSize: "13px"}}
                            key={option}
                            selected={index === selectedIndex}
                            onClick={(event) => handleMenuItemClick(event, index)}
                        >
                            {option}
                        </MenuItem>
                    ))}
                </Menu>
            </Search>

            {/* Cart & Account */}
            <Stack direction={"row"} alignItems={"center"}>
                <IconButton aria-label="cart">
                    <StyledBadge badgeContent={4} color="primary">
                        <ShoppingCartIcon />
                    </StyledBadge>
                </IconButton>

                <IconButton>
                    <PersonOutlineOutlinedIcon />
                </IconButton>
            </Stack>
        </Container>
    );
};

export default Header2;
