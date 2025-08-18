import React, { useContext, useState } from 'react';
import { ColorModeContext } from "../../theme";
import { Box, IconButton, useTheme, Typography, Stack, List, ListItemButton, ListItemText, MenuItem, Menu, Container } from "@mui/material";
import { DarkModeOutlined, LightModeOutlined } from "@mui/icons-material";
import XIcon from '@mui/icons-material/X';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
const Header1 = () => {
    const colorMode = useContext(ColorModeContext);
    const theme = useTheme();
    const options = ['EN', 'AR'];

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
        <Box sx={{ bgcolor: "#2B3445", py: "4px", borderBottomRightRadius: 4, borderBottomLeftRadius: 4  }}>
        <Container>
        <Stack direction={"row"} alignItems={"center"}>
                <Typography sx={{ mr: 2, p: "3px 10px", bgcolor: "#D23F57", borderRadius: "12px", fontSize: "10px", fontWeight: "bold", color: "white" }}>
                    HOT
                </Typography>
                <Typography sx={{ fontSize: "12px", fontWeight: 300, color: "white" }}>
                    Free Delivery for first three orders
                </Typography>

                <Box flexGrow={1} />

                {/* Dark mode toggle */}
                {theme.palette.mode === "light" ? (
                    <IconButton
                        onClick={() => {
                            localStorage.setItem("mode", "dark");
                            colorMode.toggleColorMode();
                        }}
                        color="inherit"
                    >
                        <LightModeOutlined sx={{fontSize:"18px", color:"#fff"}} />
                    </IconButton>
                ) : (
                    <IconButton
                        onClick={() => {
                            localStorage.setItem("mode", "light");
                            colorMode.toggleColorMode();
                        }}
                        color="inherit"
                    >
                        <DarkModeOutlined fontSize='small' />
                    </IconButton>
                )}

                {/* Language menu */}
                <List component="nav" sx={{p: 0 , m: 0}}>
                    <ListItemButton
                        id="language-button"
                        aria-haspopup="listbox"
                        aria-controls="language-menu"
                        aria-expanded={open ? 'true' : undefined}
                        onClick={handleClickListItem}
                        sx={{"&:hover" : {cursor: "pointer"}, px: 1}}
                    >
                        <ListItemText sx={{".MuiTypography-root" : {fontSize: "14px", color:"#fff"}}}
                            secondary={options[selectedIndex]}
                        />
                        <ExpandMoreIcon sx={{fontSize:"16px", color:"#fff"}} />
                    </ListItemButton>
                </List>
                <Menu
                    id="language-menu"
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    MenuListProps={{
                        'aria-labelledby': 'language-button',
                        role: 'listbox',
                    }}
                >
                    {options.map((option, index) => (
                        <MenuItem
                            key={option}
                            selected={index === selectedIndex}
                            onClick={(event) => handleMenuItemClick(event, index)}
                        >
                            {option}
                        </MenuItem>
                    ))}
                </Menu>

                {/* Social icons */}
                <XIcon sx={{ fontSize: "16px", color: "#fff", ml: 1 }} />
                <FacebookIcon sx={{ fontSize: "16px", color: "#FFF", ml: 1 }} />
                <InstagramIcon sx={{ fontSize: "16px", color: "#FFF", ml: 1 }} />
            </Stack>
          </Container>
        </Box>
    );
};

export default Header1;
