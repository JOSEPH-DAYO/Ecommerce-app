import Product from './Product';
import './index.css';

const ProductList = ({ products, addToCart, query }) => {
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main>
      <h2 className="product-header">Products</h2>
      <div className="product-list">
        {filteredProducts.map(product => (
          <Product
            key={product.id} // Ensure unique key
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </main>
  );
};

export default ProductList;