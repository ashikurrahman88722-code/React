import React, {use} from 'react';
import Digi from './Digi'
const ProductSection = ({toolsPromise,carts, setCarts}) => {
    const products = use(toolsPromise)
  
    
  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, id) => (
         <Digi key={product.id} product={product}carts={carts} setCarts={setCarts}/>
        ))}
      </div>
  );
};

export default ProductSection;