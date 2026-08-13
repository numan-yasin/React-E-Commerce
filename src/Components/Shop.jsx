import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/productSlice";
import { addToCart } from "../store/cartSlice";
import "./Shop.css";

const Shop = () => {
  const dispatch = useDispatch();
  const { items: products, status, error } = useSelector((state) => state.products);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filterCategory, setFilterCategory] = useState("all");

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
  };

  const filteredProducts = products.filter((product) =>
    filterCategory === "all"
      ? true
      : filterCategory === "men"
        ? product.category === "men's clothing"
        : filterCategory === "women"
          ? product.category === "women's clothing"
          : true
  );

  return (
    <div className="shop-container">
      <header className="shop-header">
        <h1>Discover Premium Clothes</h1>
        <p>Curated threads for your ultimate style statement</p>
        
        <div className="filter-tabs">
          <button
            className={`filter-btn ${filterCategory === "all" ? "active" : ""}`}
            onClick={() => setFilterCategory("all")}
          >
            All Apparel
          </button>
          <button
            className={`filter-btn ${filterCategory === "men" ? "active" : ""}`}
            onClick={() => setFilterCategory("men")}
          >
            Men's Collection
          </button>
          <button
            className={`filter-btn ${filterCategory === "women" ? "active" : ""}`}
            onClick={() => setFilterCategory("women")}
          >
            Women's Collection
          </button>
        </div>
      </header>

      {status === "loading" && (
        <div className="loading-spinner-container">
          <div className="spinner"></div>
          <p>Fetching the latest trends...</p>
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
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="product-card"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="product-image-wrapper">
                <img src={product.image} alt={product.title} className="product-image" />
                <span className="product-category-tag">
                  {product.category === "men's clothing" ? "Men" : "Women"}
                </span>
              </div>
              <div className="product-details">
                <h3 className="product-title">{product.title}</h3>
                <div className="product-rating">
                  ★ {product.rating?.rate} <span>({product.rating?.count})</span>
                </div>
                <div className="product-card-footer">
                  <span className="product-price">${product.price.toFixed(2)}</span>
                  <button
                    onClick={(e) => handleAddToCart(product, e)}
                    className="add-to-cart-btn"
                  >
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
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
                <span className="modal-category">{selectedProduct.category.toUpperCase()}</span>
                <h2>{selectedProduct.title}</h2>
                <div className="modal-rating">
                  ★ {selectedProduct.rating?.rate} / 5.0 <span>({selectedProduct.rating?.count} customer reviews)</span>
                </div>
                <p className="modal-description">{selectedProduct.description}</p>
                <div className="modal-action-row">
                  <span className="modal-price">${selectedProduct.price.toFixed(2)}</span>
                  <button
                    onClick={() => {
                      dispatch(addToCart(selectedProduct));
                      setSelectedProduct(null);
                    }}
                    className="modal-add-btn"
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

export default Shop;
