import { Box, List, ListItem, ListItemButton, ListItemText, Paper, Typography } from '@mui/material';
import React from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import KeyboardArrowRightOutlinedIcon from '@mui/icons-material/KeyboardArrowRightOutlined';

const Links = ({title}) => {
  const textStyle = { "& .MuiTypography-root": { fontSize: "15px", fontWeight: 300 } };

  return (
    <Box
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        cursor: 'pointer',
        '&:hover .dropdown': { display: 'block' },
      }}
    >
      <Typography variant="body1">{title}</Typography>
      <ExpandMoreIcon sx={{ fontSize: 16, ml: 1 }} />

      {/* Main Dropdown */}
      <Box
        className="dropdown"
        sx={{
          position: 'absolute',
          top: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'none',
          minWidth: 170,
          zIndex: 10,
        }}
      >
        <Paper sx={{ mt: 1, borderRadius: 1, boxShadow: 3 }}>
          <List>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText sx={textStyle} primary="Dashboard" />
              </ListItemButton>
            </ListItem>

            {/* Products with Submenu */}
            <ListItem
              sx={{
                ":hover .sub-link": { display: "block" },
                position: "relative",
              }}
              disablePadding
            >
              <ListItemButton>
                <ListItemText sx={textStyle} primary="Products" />
                <KeyboardArrowRightOutlinedIcon sx={{ fontSize: "small" }} />
              </ListItemButton>

              {/* Submenu */}
              <Box
                className="sub-link"
                sx={{
                  display: "none",
                  position: "absolute",
                  top: 0,
                  left: "100%",
                  minWidth: 170,
                  zIndex: 10,
                }}
              >
                <Paper sx={{ borderRadius: 1, boxShadow: 3 }}>
                  <List>
                    <ListItem disablePadding>
                      <ListItemButton sx={{ px: 1.5 }}>
                        <ListItemText sx={textStyle} primary="Add product" />
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton sx={{ px: 1.5 }}>
                        <ListItemText sx={textStyle} primary="Edit product" />
                      </ListItemButton>
                    </ListItem>
                  </List>
                </Paper>
              </Box>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText sx={textStyle} primary="Orders" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText sx={textStyle} primary="Profile" />
              </ListItemButton>
            </ListItem>
          </List>
        </Paper>
      </Box>
    </Box>
  );
};

export default Links;
