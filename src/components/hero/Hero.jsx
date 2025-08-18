import { Box, Button, Container, Link, Stack, Typography, useTheme } from '@mui/material'
import React from 'react'
// @ts-ignore
import alfaRomeoImg from '../../images/alfa_romeo_mirrored.png';
// @ts-ignore
import superCarImg from '../../images/lamborghini_resized_330x239.jpg';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import "./Slider.css";
import IconSection from './IconSection';



const mySlider = [
    {text: "Car Parts", secondText:"and more", thirdText:"Sale up to" , link:"src/images/first_resized_1840x1000.jpg" },
    {text: "Car Accessories", secondText:"and more", thirdText:"Sale up to" , link: "src/images/second_resized_1840x1000.jpg"},
    {text: "Mechanics", secondText:"and more", thirdText:"Discount up to" , link: "src/images/third_1840x1000.jpg"},  
    // to be resized tomorrow
]
const Hero = () => {
    const theme = useTheme()
return (
    <div>
        <Container >
                <Box sx={{pt:2, mt: 2.5, display:"flex", alignItems:"center", gap: 2}}>
                <Swiper
            loop={true}
        pagination={{
        dynamicBullets: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
    >
        {mySlider.map((item) => {
            return (
                <SwiperSlide key={item.link} className='parent-slider'>
                <img src={item.link} alt='first-slider' />
                <Box sx={{[
                    theme.breakpoints.up('sm')
                ]: {position:"absolute", left:"10%", textAlign: "left"},
                [theme.breakpoints.down('sm')]: {
                    pt:4, pb:6
                }
                }}>
                    <Typography sx={{color:"#222"}} variant='h5'>
                        {item.text}
                    </Typography>
                    <Typography sx={{color:"#222", fontWeight:400, my: 1}} variant='h3'>
                        {item.secondText}
                    </Typography>
                    <Stack sx={{textAlign:"left"}} direction={"row"} alignItems="center" >
                        <Typography color={"#333"} mr={1} variant='h4'>
                            {item.thirdText}
                        </Typography>
                        <Typography color={"#D23F57"} variant='h4'>
                            15%
                        </Typography>
                    </Stack>
                    <Typography sx={{color:"#000", fontWeight:300, my:1}} variant='body1'>
                        Get Free shipping on orders over 1500EGP
                    </Typography>
                    <Button sx={{px:5,py:1,mt:2,backgroundColor:"#222",boxShadow:"0px 4px 16px rgba(43,52,69,0.1)", color:"#fff", borderRadius:"1px", "&:hover" :{bgcolor:"#de0909", boxShadow: "0px 4px 16px rgba(43,52,69,0.1)"}}} variant='contained'>
                        Shop Now
                    </Button>
                </Box>
            </SwiperSlide>
            )
        })}

    </Swiper>
            
            <Box sx={{display :{xs: "none", md:"block"}}}>
                <Box sx={{position:"relative"}}>
                <img src={alfaRomeoImg} alt="Alfa Romeo" />
                <Stack sx={{position:"absolute", top: "10%",transform: "translateY(-50%", left: 33}}>
                <Typography variant='caption' sx={{color:"#2B3445" ,fontSize:"18px"}}>NEW ARRIVALS</Typography>
                <Typography variant='h6' sx={{color:"#2B3445" ,lineHeight:"16px" , mt: 1}}>Car Parts</Typography>
                <Typography variant='h6'sx={{color:"#2B3445"}} >15% off</Typography>
                <Link sx={{color: "#2B3445", display:"flex", alignItems:"center", gap:"5px", transition:"0.2s", "&:hover": {color: "#D23F57"},}} href="#" underline='none'>Shop Now!
                <ArrowForwardIcon sx={{fontSize:"13px"}} />
                </Link>
                </Stack>
                </Box>

                <Box sx={{position:"relative"}}> 
                <img src={superCarImg} alt="Alfa Romeo" />
                <Stack sx={{position:"absolute", top: "10%",transform: "translateY(-50%", left: 33}}>
                <Typography variant='caption' sx={{color:"#2B3445" ,fontSize:"18px"}}>NEW ARRIVALS</Typography>
                <Typography variant='h6' sx={{color:"#2B3445" ,lineHeight:"16px" , mt: 1}}>Car Parts</Typography>
                <Typography variant='h6'sx={{color:"#2B3445"}} >15% off</Typography>
                <Link sx={{color: "#2B3445", display:"flex", alignItems:"center", gap:"5px", transition:"0.2s", "&:hover": {color: "#D23F57"},}} href="#" underline='none'>Shop Now!
                <ArrowForwardIcon sx={{fontSize:"13px"}} />
                </Link>
                </Stack>
                </Box>
            </Box>
                </Box>


            <IconSection />
        </Container>
    </div>
)
}

export default Hero