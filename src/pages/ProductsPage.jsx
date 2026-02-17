import { Package } from 'lucide-react'
import CardProducts from '../components/CardProducts'
import useFetchedProducts from '../components/useFetchedProducts'
import Buttons from '../components/Buttons'
import { useState } from 'react'
function ProductsPage() {
  const {fetchedProducts} = useFetchedProducts()
  const [countPro , setCountPro] = useState(8)

  return (
    <div className='Products'>
        <div className="content text-center my-5">
          <span className='text-center my-5 p-2 rounded-5 fw-medium' style={{backgroundColor: "#DBEAFE" , color: "#155dfc"}}><Package className='mx-2'/>{fetchedProducts.length}<span className='ms-2'>Products Available</span></span>
          <div className="inner-content my-4">
            <h2 style={{fontSize: "48px" , fontWeight: "700"}}>All Products</h2>
          <p className='text-muted' style={{fontSize: "18px" , fontWeight: "400"}}>Browse our complete collection of premium products</p>
          </div>
        </div>
      <div className="container">
         <CardProducts num1={0} num2={countPro}/>

         <div className="btn-view-more text-center my-5">
          <button className='btn btn-primary px-5 py-3' onClick={()=> setCountPro(countPro + 8)}>Load More Products + {countPro}</button>
          <p className='text-muted my-3'>Showing {countPro} of {fetchedProducts.length} products</p>
         </div>
      </div>
      
    </div>
  )
}

export default ProductsPage