import React from "react";
import Link from "next/link";

interface ProductItemProps {
  product: any;
}

const ProductItem: React.FC<ProductItemProps> = ({ product }) => {
  return (
    <a className="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item women">
      <div className="block2">
        <div className="block2-pic hov-img0">
          <Link href={`/shop/${product.id}`}>
            <a>
              <img src={product.img} alt={product.title} />
            </a>
          </Link>
          <div className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04 js-show-modal1">
            View Details
          </div>
        </div>

        <div className="block2-txt flex-w flex-t p-t-14">
          <div className="block2-txt-child1 flex-col-l ">
            <div className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
              <Link href={`/shop/${product.id}`}>
                <a>{product.title}</a>
              </Link>
            </div>

            <span className="stext-105 cl3">
              <p>{product.price}</p>
            </span>
          </div>
        </div>
      </div>
    </a>
  );
};

export default ProductItem;
