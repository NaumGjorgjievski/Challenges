import React from "react";
import ProductItem from "./ProductItem";
import { useEffect, useState } from "react";

interface RelatedProductsProps {
  currentId: string;
}

const RelatedProducts: React.FC<RelatedProductsProps> = ({ currentId }) => {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:5001/products")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data
          .filter((products: any) => products.id !== currentId)
          .slice(0, 4);

        setProducts(filtered);
      });
  }, [currentId]);
  return (
    <section className="sec-relate-product bg0 p-t-45 p-b-105">
      <div className="container">
        <div className="p-b-45">
          <h3 className="ltext-106 cl5 txt-center">Related Products</h3>
        </div>

        <div className="wrap-slick2">
          <div className="d-flex">
            {products.map((product) => (
              <ProductItem key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RelatedProducts;
