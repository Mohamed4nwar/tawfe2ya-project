import {
    Box,
    Container,
    Divider,
    Stack,
    Typography,
    useMediaQuery,
    useTheme
} from "@mui/material";
import React from "react";
import ElectricBoltIcon from "@mui/icons-material/ElectricBolt";
import CreditScoreOutlinedIcon from "@mui/icons-material/CreditScoreOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import AccessAlarmOutlinedIcon from "@mui/icons-material/AccessAlarmOutlined";

export default function IconSection() {
    const isDesktop = useMediaQuery("(min-width:600px)");
    const theme = useTheme()
    return (
    <Container sx={{mt:3 , bgcolor: theme.palette.mode == "dark" ? "#000" : "#fff"}}>
        <Stack
        divider={isDesktop ? <Divider orientation="vertical" flexItem /> : null}
        direction="row"
        alignItems="center"
        sx={{ flexWrap: "wrap", justifyContent: "center" }}
        >
        <MyBox
            icon={<ElectricBoltIcon fontSize="large" />}
            title="Fast Delivery"
            subTitle="Starts from 25 EGP"
            isDesktop={isDesktop}
        />
        <MyBox
            icon={<WorkspacePremiumOutlinedIcon fontSize="large" />}
            title="Money Guarantee"
            subTitle="7 Days back"
            isDesktop={isDesktop}
        />
        <MyBox
            icon={<AccessAlarmOutlinedIcon fontSize="large" />}
            title="7 Days"
            subTitle="For free return"
            isDesktop={isDesktop}
        />
        <MyBox
            icon={<CreditScoreOutlinedIcon fontSize="large" />}
            title="Payment"
            subTitle="Secure Payment"
            isDesktop={isDesktop}
        />
        </Stack>
    </Container>
    );
}

const MyBox = ({ icon, title, subTitle, isDesktop }) => {
    const theme = useTheme();
    return (
    <Box
        sx={{
        width: "200px",
        py: 2,
        display: "flex",
        alignItems: "center",
        gap: 2,
        justifyContent: isDesktop ? "center" : "flex-start"
        }}
    >
        {icon}
        <Box>
        <Typography variant="body1">{title}</Typography>
        <Typography
            variant="body2"
            sx={{ fontWeight: 300, color: theme.palette.text.secondary }}
        >
            {subTitle}
        </Typography>
        </Box>
    </Box>
    );
};
