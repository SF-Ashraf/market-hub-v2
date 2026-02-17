import NotFound from "../assets/notfound-2.png"
function NotFoundPage() {
  return (
    <div className="d-flex flex-column justify-content align-items-center">
     
      <img  src={NotFound} alt="" style={{ objectFit: "contain" , height: '100%' , display: 'block'}}/>
    </div>
  );
}

export default NotFoundPage;
