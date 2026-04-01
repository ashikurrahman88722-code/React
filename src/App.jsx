import NavBar from "./component/NavBar"
import Banner from "./component/Banner"
import Started from "./component/Started"
import Priching from "./component/Priching"
import Footer from "./component/Footer"
import Digital from "./component/Digital"
import Cart from "./component/Cart"
import { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
async function getTools() {
  const res = await fetch("/Tools.json")
  return res.json()
}
const toolsPromise = getTools()
function App() {
  const [activeBtn, setActiveBtn] = useState("products")
  const [carts, setCarts]= useState([])
 const handleRemove = (id) => {
  const updatedCart = carts.filter(item => item.id !== id);
  setCarts(updatedCart);
  toast.error("Item removed ❌");
};
const handleCheckout = () => {
   if (carts.length === 0) {
    toast.info("Cart is already empty 🛒");
    return;
  }
  setCarts([]);
  toast.success("Checkout successful 🎉");
};
   return (
    <>
    <ToastContainer position="top-right" autoClose={2000}/>
  <NavBar cartCount={carts.length}/>
  <Banner/>
  <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Premium Digital Tools</h2>
          <p className="text-gray-600 mb-8">
            Choose from our curated collection of premium digital products designed to boost your productivity and creativity.
          </p>
        </div>
        </div>
  <div className="flex justify-center my-12">
<div className="inline-flex bg-white p-1 rounded-full border border-gray-200 shadow-sm">
          <button 
  onClick={() => setActiveBtn("products")} 
  className={`px-8 py-2 rounded-full font-medium transition-all ${activeBtn === "products" ? "bg-blue-600 text-white" : "text-gray-600"}`}
>
  Products
</button>

<button 
  onClick={() => setActiveBtn("carts")} 
  className={`px-8 py-2 rounded-full font-medium transition-all ${activeBtn === "carts" ? "bg-blue-600 text-white" : "text-gray-600"}`}
>
  Cart ({carts.length})
</button>
        </div>
  </div>
  {activeBtn === "products" &&<Digital toolsPromise={toolsPromise}
  activeBtn={activeBtn} 
  setActiveBtn={setActiveBtn}
  carts={carts} setCarts={setCarts}/>}
  {activeBtn === "carts" &&<Cart carts={carts} handleRemove={handleRemove} 
  handleCheckout={handleCheckout} />}
  <Started/>
  <Priching/>
  <Footer/>
    </>
  )
}

export default App
