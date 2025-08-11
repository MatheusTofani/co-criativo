"use client";
import Container from "@/components/container";
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { settingsNews } from "./carouselConfig";
import neww from "./news"

const Novidades = () => {
    return (
        <div>
            <Container>
                <h2>Novidades</h2>

                <Slider {...settingsNews}>
                    
                    {neww.map((newss, index) => (
                        <div className="w-[50px] bg-gray-500" key={index}>
                            <img src={newss.image} className="w-[50px] h-[50px] object-cover" alt="" />
                            
                        </div>
                    ))}
                </Slider>

            </Container>
        </div>
    )
}

export default Novidades;