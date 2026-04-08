import React, {useState} from 'react';
import { toast } from "react-toastify";
const Digi = ({product,carts, setCarts})=>{
    const [isBought, setIsBought] = useState(carts.some(item => item.id === product.id))
    const handleAddToCart = () => {
  const exists = carts.find(item => item.id === product.id);
  if (exists){
    toast.warning("Already added!");
    return;}
  setCarts([...carts, product]);
  setIsBought(true);
toast.success("Add to cart✅");
};
    return(
        <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative">
            <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${product.tagColor}`}>
              {product.tag}
            </span>
            <div className="text-3xl mb-4">{product.icon}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{product.title}</h3>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              {product.description}
            </p>

            <div className="mb-6">
              <span className="text-2xl font-bold text-gray-900">{product.currency}{product.price}</span>
              <span className="text-gray-400 text-sm">/{product.period}</span>
            </div>
            <ul className="space-y-3 mb-8">
              {product.features.map((feature, idx) => (
                <li key={idx} className="flex items-center text-sm text-gray-600">
                  <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
            <button
  onClick={handleAddToCart}
  className={`w-full py-3 text-white font-semibold rounded-xl ${
    isBought ? "bg-green-600" : "bg-blue-600"
  }`}
>
  {isBought ? "✅Add to cart" : "Buy Now"}
</button>
          </div>
    );
};
export default Digi;