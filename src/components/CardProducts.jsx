import React from 'react'
import useFetchedProducts from './useFetchedProducts'
import { Star } from 'lucide-react'
import Buttons from './Buttons'
import LoadingPage from './LoadingPage'

function CardProducts({num1 , num2}) {
  const   {fetchedProducts , isLoading , isError} = useFetchedProducts()
    
  return (
    <section>
        <div className="row g-5">
           {
            !isLoading &&
            fetchedProducts.slice(num1 , num2).map((pro) =>{
                const rating = pro.rating.rate
                const ratePro = Math.floor(rating)
                return(
                    <div key={pro.id} className="col-12 col-lg-3 ">
                        <div className="card h-100 w-100 shadow-md">
                                <div className="card-body  bg-body-tertiary">
                                     <span className=' text-white bg-primary rounded ms-2 mt-2 px-3 py-1' style={{fontSize: "12px" , fontWeight: "500" , textTransform: "capitalize"}}>{pro.category}</span>
                                     <img className='img-fluid  mx-auto' style={{width: "100%" , height: "150px" , objectFit: "contain"}} src={pro.image} alt="" />
                                </div>
                            <div className="card-title rounded-3 bg-white shdow-lg p-2">
                                <p className='text-black fw-medium'>{pro.description.slice(0 , 20)}......</p>
                                {[...Array(ratePro)].map((pr) => {
                                    return(
                                    <span><Star key={pr} size={20} color='gold'  fill='gold'/></span>
                                    )
                                })}

                                {[...Array(5 - ratePro)].map((pr) =>{
                                    return(
                                        <span><Star key={pr} size={20} /> </span>
                                    )
                                })}

                                <div className="group-pro d-flex justify-content-between align-items-center">
                                    <p className='text-primary fw-bold pt-3'>$ {pro.price}</p>
                                    <Buttons valueBtn={"view"} styleBtn={"btn btn-primary"} path={`/product-details/${pro.id}`}/>
                                </div>
                            </div>
                        </div>
                        
                    </div>
                )
            })

      
           }


           {
            isLoading && 
            <LoadingPage />
           }
        </div>
    </section>
  )
}

export default CardProducts