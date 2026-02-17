import { Heart, HeartIcon, HeartPlus, HeartPlusIcon, ShoppingCart, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Buttons from "../components/Buttons";
import LoadingPage from "../components/LoadingPage";

function ProductDetails() {
  const [count, setCount] = useState(1);
  const { id } = useParams();
  console.log(id);

  const [fetchedOneProduct, setFetchedOneProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsErro] = useState("");

  useEffect(() => {
    const getOneProduct = async () => {
      setIsLoading(false);

      try {
        const res = await fetch("https://fakestoreapi.com/products/" + id);
        console.log(res);
        const data = await res.json();
        setFetchedOneProduct(data);
      } catch (error) {
        setIsErro(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    getOneProduct();
  }, [id]);

  let x = fetchedOneProduct?.rating?.rate || 0;
  let y = Math.floor(x);

  return (
    <div className="container">
      <div className="row d-flex  my-5 bg-white shadow rounded-4">
      {
        !isLoading &&

            fetchedOneProduct && (
          <>
            <div className="col-12 col-lg-6 my-5">
              <div className="card-body bg-body-tertiary rounded-4">
                <img
                  className="img-fluid d-flex justify-content-center align-items-center mx-auto px-3"
                  style={{
                    width: "400px",
                    height: "500px",
                    objectFit: "contain",
                  }}
                  src={fetchedOneProduct.image}
                  alt=""
                />
              </div>
            </div>

            <div className="col-12 col-lg-6 mt-5 ">
              <span
                className="rounded px-3 py-1 fw-medium"
                style={{ backgroundColor: "#DBEAFE", color: "#1447E6" }}
              >
                {fetchedOneProduct.category}
              </span>
              <p
                className="w-75 mt-3"
                style={{ fontSize: "36px", fontWeight: "700" }}
              >
                {fetchedOneProduct.title}
              </p>
              <span>
                {[...Array(y)].map((st) => {
                  return <Star fill="gold" color="gold" key={st} />;
                })}
              </span>

              <span>
                {[...Array(5 - y)].map((st) => {
                  return <Star key={st} />;
                })}
              </span>
              <p className="mt-3 text-primary fw-bold fs-5">
                $ {fetchedOneProduct.price}
              </p>
              <hr />
              <p>Description</p>
              <p>{fetchedOneProduct.description}</p>
              <hr />
              <div className="active-btn d-flex align-items-center">
                <p className="fw-medium">
                Quantity:{" "}
                <button
                  className="btn btn-light border"
                  onClick={() => setCount((prev) => (prev > 0 ? prev - 1 : 0))}
                >
                  -
                </button>{" "}
                <span className="px-3 bg-light opacity-75">{count}</span>{" "}
                <button
                  className="btn btn-light border"
                  onClick={() => setCount(prev => prev+1)  }
                >
                  +
                </button>
                </p>
                <br />
                
                

                
              
           
              </div>

              <div className="group-btn d-flex gap-4 align-items-center mt-3">
                <div className="col-12 col-lg-10">
                  <Buttons styleBtn={"btn btn-primary w-100 py-3"}>Add To Cart</Buttons>
                </div>

                <div className="col-12 col-lg-4 ">
                  <HeartIcon size={35} className="w-25"/>
                </div>
              </div>
            </div>
          </>
        )}
      

        

        {isLoading &&
          <>
          <LoadingPage />
          </>
        }
      </div>
    </div>
  );
}

export default ProductDetails;
