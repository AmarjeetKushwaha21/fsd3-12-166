const Product = ({ title, thumbnail, price, rating, description }) => {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md">

      {/* Product Image */}
      <div className="h-48 w-full overflow-hidden bg-gray-100">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">

        <div className="mb-1 flex items-start justify-between gap-2">
          <h2 className="line-clamp-1 text-lg font-semibold text-gray-900">
            {title}
          </h2>

          <span className="inline-flex shrink-0 items-center rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
            ★ {rating}
          </span>
        </div>

        <p className="mb-4 line-clamp-2 text-sm text-gray-600">
          {description}
        </p>

        {/* Price & Button */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xl font-bold text-gray-900">
            ${price}
          </span>

          <button
            type="button"
            className="rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
};

export default Product;