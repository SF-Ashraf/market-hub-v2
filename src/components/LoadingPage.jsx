import React from 'react'
import { RingLoader } from "react-spinners";

function LoadingPage() {
  return (
    <div className="d-flex align-items-center justify-content-center align-item-center " style={{height: "50vh" , padding: "150px"}}>
        <RingLoader color='#1447E6'/>
        <p>Loading ........</p>
    </div>
  )
}

export default LoadingPage