import { Box, Typography } from '@mui/material'
import React from 'react'

export default function Footer() {
return (
    <Box sx={{bgcolor: "#2B3445", py: 1.3, borderTopLeftRadius: 8, borderTopRightRadius: 8}}>
        <Typography justifyContent={"center"} display={"flex"} alignItems={"center"} color={"HighlightTex"} variant='h6' sx={{fontSize: 18}}>
            Tawfe2ya Project © 2025. All rights reserved.
        </Typography>

    </Box>
)
}
