import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState({
    name: '',
    category: 'Cakes',
    price: 0,
    ingredients: [],
    description: '',
    image: '',
    isAvailable: true,
    isVegetarian: true,
    isGlutenFree: false,
    calories: ''
  });
  const [ingredientInput, setIngredientInput] = useState('');

  const fetchProduct = useCallback(async () => {
    if (id) {
      try {
        setLoading(true);
        const response = await axios.get(`/api/products/${id}`);
        setProduct(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    }
  }, [id]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct({
      ...product,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const addIngredient = () => {
    if (ingredientInput.trim() && !product.ingredients.includes(ingredientInput)) {
      setProduct({
        ...product,
        ingredients: [...product.ingredients, ingredientInput]
      });
      setIngredientInput('');
    }
  };

  const removeIngredient = (ingredientToRemove) => {
    setProduct({
      ...product,
      ingredients: product.ingredients.filter(ingredient => ingredient !== ingredientToRemove)
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addIngredient();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (id) {
        await axios.post(`/api/products/update/${id}`, product);
      } else {
        await axios.post('/api/products/add', product);
      }
      navigate('/');
    } catch (error) {
      console.error('Error saving product:', error);
      setLoading(false);
    }
  };

  if (loading && id) {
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

  return (
    <div className="container mt-4">
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <a href="/">
              <i className="bi bi-house-door mr-1"></i> Home
            </a>
          </li>
          <li className="breadcrumb-item">
            <a href="/">Products</a>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            {id ? 'Edit Product' : 'Add New Product'}
          </li>
        </ol>
      </nav>

      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">
            <i className={`bi ${id ? 'bi-pencil' : 'bi-plus-circle'} mr-2`}></i>
            {id ? 'Edit Product' : 'Add New Product'}
          </h3>
        </div>
        <div className="card-body p-4">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-8">
                <div className="form-group mb-3">
                  <label className="form-label fw-bold">Product Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={product.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g., Chocolate Cake, Croissant, etc."
                  />
                </div>
              </div>
              <div className="col-md-4">
                <div className="form-group mb-3">
                  <label className="form-label fw-bold">Category *</label>
                  <select
                    className="form-select"
                    name="category"
                    value={product.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="Cakes">Cakes</option>
                    <option value="Pastries">Pastries</option>
                    <option value="Breads">Breads</option>
                    <option value="Cookies">Cookies</option>
                    <option value="Donuts">Donuts</option>
                    <option value="Pies">Pies</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-md-3">
                <div className="form-group mb-3">
                  <label className="form-label fw-bold">Price ($) *</label>
                  <input
                    type="number"
                    className="form-control"
                    name="price"
                    value={product.price}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
              </div>
              <div className="col-md-3">
                <div className="form-group mb-3">
                  <label className="form-label fw-bold">Calories</label>
                  <input
                    type="number"
                    className="form-control"
                    name="calories"
                    value={product.calories}
                    onChange={handleChange}
                    min="0"
                    placeholder="Optional"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="form-group mb-3">
                  <label className="form-label fw-bold">Image URL</label>
                  <input
                    type="url"
                    className="form-control"
                    name="image"
                    value={product.image}
                    onChange={handleChange}
                    placeholder="https://example.com/product-image.jpg"
                  />
                </div>
              </div>
            </div>

            <div className="form-group mb-3">
              <label className="form-label fw-bold">Description *</label>
              <textarea
                className="form-control"
                name="description"
                value={product.description}
                onChange={handleChange}
                rows="4"
                required
                placeholder="Describe the product, its taste, texture, and any special features..."
              ></textarea>
            </div>

            <div className="form-group mb-4">
              <label className="form-label fw-bold">Ingredients</label>
              <div className="input-group mb-2">
                <input
                  type="text"
                  className="form-control"
                  value={ingredientInput}
                  onChange={(e) => setIngredientInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter an ingredient (e.g., Flour, Sugar, Chocolate)"
                />
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={addIngredient}
                >
                  <i className="bi bi-plus-circle"></i> Add
                </button>
              </div>
              
              {product.ingredients.length > 0 && (
                <div className="mt-2">
                  <h6 className="mb-2">Added Ingredients:</h6>
                  <div className="d-flex flex-wrap gap-2">
                    {product.ingredients.map((ingredient, index) => (
                      <span key={index} className="badge bg-light text-dark border p-2 d-flex align-items-center">
                        <i className="bi bi-check-lg text-success me-1"></i>
                        {ingredient}
                        <button
                          type="button"
                          className="btn-close ms-2"
                          onClick={() => removeIngredient(ingredient)}
                          aria-label="Remove"
                          style={{ fontSize: '0.6rem' }}
                        ></button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="row mb-4">
              <div className="col-md-4">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="isAvailable"
                    name="isAvailable"
                    checked={product.isAvailable}
                    onChange={handleChange}
                  />
                  <label className="form-check-label fw-bold" htmlFor="isAvailable">
                    Available for Sale
                  </label>
                </div>
              </div>
              <div className="col-md-4">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="isVegetarian"
                    name="isVegetarian"
                    checked={product.isVegetarian}
                    onChange={handleChange}
                  />
                  <label className="form-check-label fw-bold" htmlFor="isVegetarian">
                    Vegetarian
                  </label>
                </div>
              </div>
              <div className="col-md-4">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="isGlutenFree"
                    name="isGlutenFree"
                    checked={product.isGlutenFree}
                    onChange={handleChange}
                  />
                  <label className="form-check-label fw-bold" htmlFor="isGlutenFree">
                    Gluten-Free
                  </label>
                </div>
              </div>
            </div>

            <div className="d-flex gap-2">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    {id ? 'Updating...' : 'Adding...'}
                  </>
                ) : (
                  <>
                    <i className={`bi ${id ? 'bi-check-circle' : 'bi-plus-circle'} me-2`}></i>
                    {id ? 'Update Product' : 'Add Product'}
                  </>
                )}
              </button>
              
              <button 
                type="button" 
                className="btn btn-outline-secondary"
                onClick={() => navigate('/')}
              >
                <i className="bi bi-arrow-left me-2"></i> Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ProductForm;