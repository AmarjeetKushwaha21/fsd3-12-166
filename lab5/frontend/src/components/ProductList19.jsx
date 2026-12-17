import { useState, useEffect } from "react";
import Product from "./Product";

const ProductList19 = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const resp = await fetch("https://dummyjson.com/products");

        if (!resp.ok) {
          throw new Error("Products not able to fetch");
        }

        const data = await resp.json();
        setProducts(data.products);

      } catch (err) {
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <h2 className="mt-10 text-center text-xl">Loading products...</h2>;
  }

  if (error) {
    return <h2 className="mt-10 text-center text-red-500">{error}</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between border-b border-gray-200 pb-4">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            ProductList19
          </h1>

          <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
            Total: {products.length} products found
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((item) => (
            <Product key={item.id} {...item} />
          ))}
        </div>

      </div>
    </div>
  );
};

export default ProductList19;