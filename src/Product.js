
const Product = ({ product, addToCart }) => {
    return (
        <div className="product-card">
            <h2>{product.name}</h2>
            <img src={product.image} alt={product.name} className="product-image" />
            <p>Price: NGN {product.price.toLocaleString()}</p>
            <p>Quantity: {product.quantity}</p>
            <button
                onClick={() => addToCart(product)}
                disabled={product.quantity === 0}
                className="cartadder"
            >
                {product.quantity === 0 ? "Out of Stock" : "Add to Cart"}
            </button>
        </div>
    );
};

export default Product;