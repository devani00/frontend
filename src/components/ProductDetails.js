import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/products/${id}`);
      setProduct(response.data);
      setLoading(false);
      } catch (error) {
      console.error('Error fetching product:', error);
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mt-4">
        <div className="text-center py-5">
          <i className="bi bi-exclamation-triangle-fill text-warning" style={{ fontSize: '3rem' }}></i>
          <h3 className="mt-3">Product Not Found</h3>
          <p className="text-muted">The product you're looking for doesn't exist or may have been removed.</p>
          <Link to="/" className="btn btn-primary mt-2">
            <i className="bi bi-arrow-left mr-2"></i> Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">
              <i className="bi bi-house-door mr-1"></i> Home
            </Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/">Products</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="card shadow-sm">
        <div className="row no-gutters">
          <div className="col-md-6">
            <img 
              src={product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3'} 
              className="card-img" 
              alt={product.name}
              style={{height: '100%', minHeight: '500px', objectFit: 'cover'}}
            />
          </div>
          <div className="col-md-6">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h2 className="card-title mb-0">{product.name}</h2>
                  <span className="badge bg-secondary">{product.category}</span>
                </div>
                <span className={`badge ${product.isAvailable ? 'bg-success' : 'bg-danger'} p-2`}>
                  {product.isAvailable ? (
                    <>
                      <i className="bi bi-check-circle-fill mr-1"></i> Available
                    </>
                  ) : (
                    <>
                      <i className="bi bi-x-circle-fill mr-1"></i> Out of Stock
                    </>
                  )}
                </span>
              </div>
              
              <h3 className="text-primary mb-4">${product.price.toFixed(2)}</h3>
              
              <div className="row mb-4">
                {product.calories && (
                  <div className="col-6 mb-3">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-fire text-muted mr-2" style={{ fontSize: '1.5rem' }}></i>
                      <div>
                        <div className="text-muted small">Calories</div>
                        <div className="font-weight-bold">{product.calories} kcal</div>
                      </div>
                    </div>
                  </div>
                )}
                <div className="col-6 mb-3">
                  <div className="d-flex align-items-center">
                    <i className="bi bi-tag text-muted mr-2" style={{ fontSize: '1.5rem' }}></i>
                    <div>
                      <div className="text-muted small">Category</div>
                      <div className="font-weight-bold">{product.category}</div>
                    </div>
                  </div>
                </div>
                {product.isVegetarian && (
                  <div className="col-6 mb-3">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-tree text-success mr-2" style={{ fontSize: '1.5rem' }}></i>
                      <div>
                        <div className="text-muted small">Dietary</div>
                        <div className="font-weight-bold">Vegetarian</div>
                      </div>
                    </div>
                  </div>
                )}
                {product.isGlutenFree && (
                  <div className="col-6 mb-3">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-check-circle text-primary mr-2" style={{ fontSize: '1.5rem' }}></i>
                      <div>
                        <div className="text-muted small">Dietary</div>
                        <div className="font-weight-bold">Gluten-Free</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <h5>
                <i className="bi bi-list-check text-primary mr-2"></i>
                Ingredients
              </h5>
              <div className="mb-4">
                {product.ingredients.map((ingredient, index) => (
                  <span key={index} className="badge bg-light text-dark border mr-1 mb-2 p-2">
                    <i className="bi bi-check-lg text-success mr-1"></i>
                    {ingredient}
                  </span>
                ))}
              </div>
              
              <h5>
                <i className="bi bi-card-text text-primary mr-2"></i>
                Description
              </h5>
              <p className="card-text mb-4">{product.description}</p>
              
              <div className="d-flex flex-wrap gap-2 mt-4">
                <Link to={`/edit/${product._id}`} className="btn btn-warning">
                  <i className="bi bi-pencil mr-2"></i> Edit Product
                </Link>
                <Link to="/" className="btn btn-secondary">
                  <i className="bi bi-arrow-left mr-2"></i> Back to Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;