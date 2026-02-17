import React from 'react'
import Buttons from './Buttons'
import { ArrowRight } from 'lucide-react'

function HeroSection() {
  return (
    <div className='hero-section d-flex flex-column justify-content-center align-items-center mb-5'>
        

        <div className="content-hero text-center text-white" >
            <h2 style={{fontSize: "72px" , fontWeight: "700"}}>Discover Amazing Products
            <br /><span style={{color : "oklch(0.707 0.165 254.624)"}}> At Great Prices</span> </h2>
            <p className='text-light' style={{fontSize: "24px" , fontWeight: "400"}}>Shop from our curated collection of premium products. <br />Quality guaranteed, prices you'll love.</p>
        </div>

        <div className="group-btn d-flex gap-5 align-items-center mt-3">
            <Buttons  styleBtn={"btn btn-primary rounded-3 btn-shop "} path={"/products"}>Shop Now <span><ArrowRight className='arrow'/></span></Buttons>
            <Buttons styleBtn={"btn-view rounded-3"} valueBtn={"View Products"} path={"/products"}/>
        </div>


    </div>
  )
}

export default HeroSection
