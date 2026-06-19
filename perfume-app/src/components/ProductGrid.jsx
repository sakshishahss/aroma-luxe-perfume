import ProductCard from "./ProductCard";
import "../styles/ProductGrid.css";

function ProductGrid({ perfumes }) {
  return (
    <div className="product-grid">
      {perfumes.map((perfume) => (
        <ProductCard
          key={perfume.id}
          {...perfume}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
// import ProductCard from "./ProductCard";

// function ProductGrid({ perfumes }) {
//   return (
//     <div className="products-grid">
//       {perfumes.map((perfume) => (
//         <ProductCard
//           key={perfume.id}
//           id={perfume.id}
//           image={perfume.image}
//           name={perfume.name}
//           price={perfume.price}
//         />
//       ))}
//     </div>
//   );
// }

// export default ProductGrid;