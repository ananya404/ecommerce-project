import React from 'react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product, onToast }) => {
  const { cart, dispatch } = useCart();
  const inCart = cart.some(i => i.id === product.id);

  const handleAdd = () => {
    dispatch({ type: 'ADD_ITEM', payload: product });
    onToast && onToast(`${product.name} added to cart!`);
  };

  return (
    <div className="product-card fade-up">
      <div className="product-img-wrap">
        <img src={product.image} alt={product.name} className="product-img" loading="lazy" />
        <span className="product-category badge badge-accent">{product.category}</span>
      </div>
      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">₹{product.price.toLocaleString()}</span>
          <button
            className={`btn btn-sm ${inCart ? 'btn-outline' : 'btn-primary'}`}
            onClick={handleAdd}
          >
            {inCart ? '+ Add More' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
