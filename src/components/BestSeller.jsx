import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    const bestProduct = products.filter((item) => item.bestseller);
    setBestSeller(bestProduct.slice(0, 5));
  }, [products]);
  
  return (
    <div className="my-10">
      <div className="text-center py-8 text-3xl">
        <Title text={"BEST"} text2={"SELLERS"} />
        <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
        the most loved and popular styles chosen by our customers! 
        These top-rated outfits are a perfect mix of comfort, quality, and trendiness.
         Whether you're looking for everyday essentials or statement pieces, our best-selling 
         collection has something for everyone. Don't miss out on these must-have fashion
          favorites – grab yours before they sell out!
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {
          bestSeller.map((item, index) => {
            return (
              <ProductItem 
                key={index} 
                id={item._id} 
                name={item.name} 
                image={item.image} 
                price={item.price} 
              />
            );
          })
        }
      </div>
    </div>
  );
};

export default BestSeller;
