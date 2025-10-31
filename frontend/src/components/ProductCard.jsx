function ProductCard({product, addToCart}) {
  return (
    <div className="group relative rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl">
      <div className="mb-3">
        <h3 className="text-xl font-semibold text-gray-800 transition-colors duration-300 hover:text-cyan-600">
          {product.name}
        </h3>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-2xl font-bold text-cyan-600">
          ${product.price}
        </span>
        <button
          onClick={() => addToCart(product)}
          className="transform rounded-lg bg-cyan-600 px-6 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-cyan-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 active:scale-95"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;