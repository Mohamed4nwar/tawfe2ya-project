import { Accordion, AccordionDetails, AccordionSummary, Box, Container, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Stack, Typography, useMediaQuery, useTheme } from '@mui/material';
import React, { useState } from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import WindowIcon from '@mui/icons-material/Window';
import KeyboardArrowRightOutlinedIcon from '@mui/icons-material/KeyboardArrowRightOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';
import TwoWheelerIcon from '@mui/icons-material/TwoWheeler';
import HandymanIcon from '@mui/icons-material/Handyman';
import CloseIcon from '@mui/icons-material/Close';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Links from './Links';


const Header3 = () => {
const [anchorEl, setAnchorEl] = useState(null);
const open = Boolean(anchorEl);
const theme = useTheme();

const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
};

const handleClose = () => {
    setAnchorEl(null);
};

const [state, setState] = useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
});

const toggleDrawer = (anchor, open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
    return;
    }

    setState({ ...state, [anchor]: open });
};

return (
    <Container sx={{display:"flex", justifyContent:"space-between", alignItems:"center", mt: 5}}>
        <Box>
        <Button
        id="basic-button"
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        sx={{
        width: 222,
        // @ts-ignore
        bgcolor: theme.palette.myColor.main,
        color: theme.palette.text.primary,
        border: '1px solid',
        borderColor: theme.palette.divider,
        display: 'flex',
        alignItems: 'center',
        textTransform: 'capitalize'
        }}
    >
        <WindowIcon />
        <Typography sx={{ mx: 1 }}>Categories</Typography>
        <Box flexGrow={1} />
        <KeyboardArrowRightOutlinedIcon />
    </Button>

    <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
        list: {'aria-labelledby': 'basic-button',
        },
        }}
        // @ts-ignore
        sx={{".MuiPaper-root": {width:222, bgcolor: theme.palette.myColor.main}}}
    >
        <MenuItem onClick={handleClose}>
        <ListItemIcon>
            <DirectionsCarIcon fontSize="small" />
        </ListItemIcon>
        <ListItemText>Cars</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleClose}>
        <ListItemIcon>
            <TwoWheelerIcon fontSize="small" />
        </ListItemIcon>
        <ListItemText>Motorcycle</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleClose}>
        <ListItemIcon>
            <HandymanIcon fontSize="small" />
        </ListItemIcon>
        <ListItemText>Mechanics</ListItemText>
        </MenuItem>
    </Menu>

        </Box>

        {useMediaQuery('(min-width:1200px)') && (
            <Stack gap={4} direction={"row"} alignItems={"center"}>
        <Links title={"Home"}/>
        <Links title={"Mega Menu"}/>
        <Links title={"Full Screen Menu"}/>
        <Links title={"Pages"}/>
        <Links title={"User Account"}/>
        <Links title={"Vendor Account"}/>

            </Stack>
        )}

        


        {useMediaQuery('(max-width:1200px)') &&(    <IconButton onClick={toggleDrawer("top", true)}>
    <MenuIcon />
    </IconButton>)}



    <Drawer
            anchor={"top"}
            open={state["top"]}
            onClose={toggleDrawer("top", false)}
            sx={{".MuiPaper-root.css-k1yagv-MuiPaper-root-MuiDrawer-paper": {height: "100%", }}}
        >
                

<Box sx={{width: 444, mx:"auto", mt: 6, position:"relative", pt: 10}}>
    <IconButton sx={{ ":hover" : {rotate: "180deg", color:"red",transition:"0.3s"}, position:"absolute", top: 0, right: 0}} onClick={toggleDrawer("top", false)}>
        <CloseIcon />
    </IconButton>
    {[{mainLink: "Home", subLink: ["Link 1", "Link 2", "Link 3"]}, {mainLink: "Mega menu",subLink: ["Link 1", "Link 2", "Link 3"] }, {mainLink:"full screen menu", subLink: ["Link 1", "Link 2", "Link 3"]}, {mainLink: "pages",subLink: ["Link 1", "Link 2", "Link 3"]},{mainLink: "user account",subLink: ["Link 1", "Link 2", "Link 3"]},{mainLink: "vendor account",subLink: ["Link 1", "Link 2", "Link 3"]}].map((item) => (
        <Accordion key={item.
// @ts-ignore
        mainLink} elevation={2} sx={{bgcolor: "initial"}}>
        <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        aria-controls="panel1-content"
        id="panel1-header"
        >
        <Typography component="span">{item.
// @ts-ignore
        mainLink}</Typography>
        </AccordionSummary>
        <List sx={{py:0 , my: 0}}>
        {item.subLink.map((link)=> {
            return(
                <ListItem key={link} sx={{py:0 , my: 0}}>
            <ListItemButton>
            <ListItemText primary={link} />
            </ListItemButton>
        </ListItem>
            )
        })}
        </List>
    </Accordion>
    ))}
</Box>
    </Drawer>

    </Container>
);
};

export default Header3;
