import React from "react";
import Slider from "react-slick";
import './slider.scss'
import heroImage from "../../assets/frontend_assets/hero_img.png"


export default function SimpleSlider() {
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true
  };
  return (
    <Slider {...settings}>
      <div className="slides">
        <div className="left-contant">
          <h5>_______OUR BESTSELLERS</h5>
          <h1>Latest Arrivals</h1>
          <h5>SHOP NOW_______</h5>
        </div>
        <div className="right-img">
          <img src={heroImage} alt="" />
        </div>
      </div>
      <div className="slides">
        <div className="left-contant">
          <h5>_______OUR BESTSELLERS</h5>
          <h1>Latest Arrivals</h1>
          <h5>SHOP NOW_______</h5>
        </div>
        <div className="right-img">
          <img src={heroImage} alt="" />
        </div>
      </div>
      <div className="slides">
        <div className="left-contant">
          <h5>_______OUR BESTSELLERS</h5>
          <h1>Latest Arrivals</h1>
          <h5>SHOP NOW_______</h5>
        </div>
        <div className="right-img">
          <img src={heroImage} alt="" />
        </div>
      </div>
      <div className="slides">
        <div className="left-contant">
          <h5>_______OUR BESTSELLERS</h5>
          <h1>Latest Arrivals</h1>
          <h5>SHOP NOW_______</h5>
        </div>
        <div className="right-img">
          <img src={heroImage} alt="" />
        </div>
      </div>
      <div className="slides">
        <div className="left-contant">
          <h5>_______OUR BESTSELLERS</h5>
          <h1>Latest Arrivals</h1>
          <h5>SHOP NOW_______</h5>
        </div>
        <div className="right-img">
          <img src={heroImage} alt="" />
        </div>
      </div>
      <div className="slides">
        <div className="left-contant">
          <h5>_______OUR BESTSELLERS</h5>
          <h1>Latest Arrivals</h1>
          <h5>SHOP NOW_______</h5>
        </div>
        <div className="right-img">
          <img src={heroImage} alt="" />
        </div>
      </div>
    </Slider>
  );
}