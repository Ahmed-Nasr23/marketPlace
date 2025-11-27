import React from 'react';
import { useParams, Link } from 'react-router-dom';


const CategoryPage = ({ products, addToCart }) => {
  const { categoryName } = useParams();

  const filteredProducts = products.filter(
    (product) => product.category.toLowerCase() === categoryName.toLowerCase()
  );

  const displayCategoryName = categoryName
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <div className="category-page">
      <h1>{displayCategoryName}</h1>

      {products.length === 0 ? (
        <p>Loading products...</p>
      ) : filteredProducts.length === 0 ? (
        <p>No products found in this category.</p>
      ) : (
        <div className="prlist">
          {filteredProducts.map((product) => (
            <div key={product.id} className='pritem'>
              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
              <Link to={`/product/${product.id}`} className='pr-link'>
                <img src={product.image} alt={product.title} />
                <h4>{product.title}</h4>
                <p>Price: ${product.price}</p>
              </Link>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryPage;