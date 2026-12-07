import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import banner1 from "../images/banner1.jpg";
import banner2 from "../images/banner2.jpg";
import banner3 from "../images/banner3.jpg";
function Banner() {
    return (
        <div>
            <Carousel>
                <Carousel.Item>
                    <img src={banner1} width={1500} height={500}></img>
                    <Carousel.Caption>
                        <h3 style={{textAlign: "center"}}>DISCOVER YOUR MOVIE</h3>
                        <p>Enjoy the latest movies and exciting cinema experiences.</p>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img src={banner2} width={1500} height={500}></img>
                    <Carousel.Caption>
                        <h3>SPECIAL MOVIE TICKET</h3>
                        <p>Get special offers when booking your favorite movie tickets.</p>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <img src={banner3} width={1500} height={500}></img>
                    <Carousel.Caption>
                        <h3>BOOK YOUR TICKETS NOW</h3>
                        <p>
                           Choose your favorite movie and book your tickets today.
                        </p>
                    </Carousel.Caption>
                </Carousel.Item>
            </Carousel>
        </div>
    )
}

export default Banner
