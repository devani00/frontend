import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    category: '',
    isVegetarian: '',
    isGlutenFree: ''
  });

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
      if (filters.category) params.append('category', filters.category);
      if (filters.isVegetarian) params.append('isVegetarian', filters.isVegetarian);
      if (filters.isGlutenFree) params.append('isGlutenFree', filters.isGlutenFree);
      
      const response = await axios.get(`/api/products?${params}`);
      setProducts(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  }, [searchTerm, filters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const deleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`/api/products/${id}`);
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilters({
      minPrice: '',
      maxPrice: '',
      category: '',
      isVegetarian: '',
      isGlutenFree: ''
    });
  };

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="hero-title">Welcome to Sweet Bakery</h1>
        <p className="hero-subtitle">Discover our delicious baked goods</p>
        <Link to="/add" className="btn btn-primary btn-lg">
          Add New Product <i className="bi bi-plus-circle ml-2"></i>
        </Link>
      </div>

      {/* Search and Filter Section */}
      <div className="card mb-4">
        <div className="card-body">
          <h4 className="mb-4">Search & Filter</h4>
          <form onSubmit={handleSearch}>
            <div className="row">
              <div className="col-md-3 mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="col-md-2 mb-3">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Min Price"
                  name="minPrice"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="col-md-2 mb-3">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Max Price"
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                />
              </div>
              <div className="col-md-2 mb-3">
                <select
                  className="form-control"
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                >
                  <option value="">All Categories</option>
                  <option value="Cakes">Cakes</option>
                  <option value="Pastries">Pastries</option>
                  <option value="Breads">Breads</option>
                  <option value="Cookies">Cookies</option>
                  <option value="Donuts">Donuts</option>
                  <option value="Pies">Pies</option>
                </select>
              </div>
              <div className="col-md-3 mb-3 d-flex">
                <button type="submit" className="btn btn-primary mr-2 flex-grow-1">
                  <i className="bi bi-search mr-1"></i> Search
                </button>
                <button type="button" className="btn btn-outline-secondary" onClick={clearFilters}>
                  <i className="bi bi-arrow-clockwise"></i>
                </button>
              </div>
            </div>
            <div className="row">
              <div className="col-md-3 mb-3">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="vegetarianFilter"
                    name="isVegetarian"
                    value="true"
                    checked={filters.isVegetarian === 'true'}
                    onChange={(e) => setFilters({...filters, isVegetarian: e.target.checked ? 'true' : ''})}
                  />
                  <label className="form-check-label" htmlFor="vegetarianFilter">
                    Vegetarian Only
                  </label>
                </div>
              </div>
              <div className="col-md-3 mb-3">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="glutenFreeFilter"
                    name="isGlutenFree"
                    value="true"
                    checked={filters.isGlutenFree === 'true'}
                    onChange={(e) => setFilters({...filters, isGlutenFree: e.target.checked ? 'true' : ''})}
                  />
                  <label className="form-check-label" htmlFor="glutenFreeFilter">
                    Gluten-Free Only
                  </label>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Results Count */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Our Products ({products.length})</h4>
      </div>

      {/* Loading Indicator */}
      {loading && <div className="loading-spinner"></div>}

      {/* Products Grid */}
      {!loading && (
        <div className="row">
          {products.map((product, index) => (
            <div key={product._id} className="col-lg-4 col-md-6 mb-4">
              <div className="card product-card h-100">
                <div className="position-relative">
                  <img 
                    src={product.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3'} 
                    className="card-img-top product-image" 
                    alt={product.name}
                  />
                  <span className="position-absolute top-0 end-0 bg-danger text-white p-1 m-2 rounded">
                    {product.isAvailable ? 'Available' : 'Out of Stock'}
                  </span>
                </div>
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{product.name}</h5>
                  <span className="badge badge-secondary mb-2">{product.category}</span>
                  <div className="product-price mb-2">${product.price.toFixed(2)}</div>
                  
                  <div className="mb-3">
                    {product.isVegetarian && (
                      <span className="badge badge-vegetarian mr-2">Vegetarian</span>
                    )}
                    {product.isGlutenFree && (
                      <span className="badge badge-glutenfree">Gluten-Free</span>
                    )}
                  </div>
                  
                  <p className="card-text flex-grow-1">
                    {product.description.length > 100 
                      ? product.description.substring(0, 100) + '...' 
                      : product.description}
                  </p>
                  
                  {product.ingredients.length > 0 && (
                    <div className="mt-2">
                      <h6>Key Ingredients:</h6>
                      <div>
                        {product.ingredients.slice(0, 3).map((ingredient, index) => (
                          <span key={index} className="feature-tag">{ingredient}</span>
                        ))}
                        {product.ingredients.length > 3 && (
                          <span className="feature-tag">+{product.ingredients.length - 3} more</span>
                        )}
                      </div>
                    </div>
                  )}
                  
                  <div className="card-footer bg-white border-0 px-0 pb-0 mt-auto">
                    <div className="d-flex justify-content-between">
                      <Link to={`/product/${product._id}`} className="btn btn-info btn-sm">
                        <i className="bi bi-eye mr-1"></i> Details
                      </Link>
                      <Link to={`/edit/${product._id}`} className="btn btn-warning btn-sm">
                        <i className="bi bi-pencil mr-1"></i> Edit
                      </Link>
                      <button 
                        onClick={() => deleteProduct(product._id)} 
                        className="btn btn-danger btn-sm"
                      >
                        <i className="bi bi-trash mr-1"></i> Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && products.length === 0 && (
        <div className="text-center py-5">
          <div className="mb-4">
            <i className="bi bi-basket" style={{ fontSize: '4rem', opacity: 0.5 }}></i>
          </div>
          <h4>No products found</h4>
          <p className="text-muted">Try adjusting your search filters or add a new product.</p>
          <Link to="/add" className="btn btn-primary mt-2">
            Add Your First Product
          </Link>
        </div>
      )}

      {/* Simple Footer */}
      <footer className="footer mt-5">
        <div className="container">
          <p>© 2025 Sweet Bakery. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default ProductList;