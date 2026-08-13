import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/productSlice";
import { addToCart } from "../store/cartSlice";
import "./OnSale.css";

const OnSale = () => {
  const dispatch = useDispatch();
  const { items: products, status, error } = useSelector((state) => state.products);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const DISCOUNT_RATE = 0.2;

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const getDiscountedPrice = (price) => {
    return price * (1 - DISCOUNT_RATE);
  };

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    const discountedPrice = getDiscountedPrice(product.price);
    dispatch(addToCart({ ...product, price: discountedPrice, originalPrice: product.price, isDiscounted: true }));
  };

  return (
    <div className="onsale-container">
      <header className="onsale-header">
        <div className="sale-badge-large">SALE 20% OFF</div>
        <h1>Exclusive Deals On Clothing</h1>
        <p>Grab your favorite outfits at a premium discount. Limited time only.</p>
      </header>

      {status === "loading" && (
        <div className="loading-spinner-container">
          <div className="spinner"></div>
          <p>Finding exclusive deals...</p>
        </div>
      )}

      {status === "failed" && (
        <div className="error-container">
          <p className="error-message">⚠️ Error: {error}</p>
          <button className="retry-btn" onClick={() => dispatch(fetchProducts())}>
            Retry Load
          </button>
        </div>
      )}

      {status === "succeeded" && (
        <div className="product-grid">
          {products.map((product) => {
            const discountedPrice = getDiscountedPrice(product.price);
            
            return (
              <div
                key={product.id}
                className="product-card sale-card"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.title} className="product-image" />
                  <span className="sale-tag">20% OFF</span>
                </div>
                <div className="product-details">
                  <h3 className="product-title">{product.title}</h3>
                  <div className="product-rating">
                    ★ {product.rating?.rate} <span>({product.rating?.count})</span>
                  </div>
                  <div className="product-card-footer">
                    <div className="price-row">
                      <span className="original-price">${product.price.toFixed(2)}</span>
                      <span className="discounted-price">${discountedPrice.toFixed(2)}</span>
                    </div>
                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      className="add-to-cart-btn sale-btn"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedProduct && (
        <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProduct(null)}>
              ✕
            </button>
            <div className="modal-body">
              <div className="modal-image-pane">
                <img src={selectedProduct.image} alt={selectedProduct.title} />
              </div>
              <div className="modal-info-pane">
                <span className="modal-category sale-modal-category">FLASH DEAL - 20% OFF</span>
                <h2>{selectedProduct.title}</h2>
                <div className="modal-rating">
                  ★ {selectedProduct.rating?.rate} / 5.0 <span>({selectedProduct.rating?.count} customer reviews)</span>
                </div>
                <p className="modal-description">{selectedProduct.description}</p>
                <div className="modal-action-row">
                  <div className="modal-price-pane">
                    <span className="modal-orig-price">${selectedProduct.price.toFixed(2)}</span>
                    <span className="modal-disc-price">${getDiscountedPrice(selectedProduct.price).toFixed(2)}</span>
                  </div>
                  <button
                    onClick={() => {
                      const discountedPrice = getDiscountedPrice(selectedProduct.price);
                      dispatch(addToCart({ ...selectedProduct, price: discountedPrice, originalPrice: selectedProduct.price, isDiscounted: true }));
                      setSelectedProduct(null);
                    }}
                    className="modal-add-btn sale-modal-btn"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OnSale;
