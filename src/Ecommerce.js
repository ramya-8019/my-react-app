import { useState } from "react";
import Product from "./Product";

function Ecommerce() {
  const [item, setItem] = useState([]);
  const [name, setName] = useState("");
  const [search, setSearch] = useState(""); // Stores the search term separately

  const showProduct = () => {
    setItem(Product);        
    setSearch(name);         
    setName("");             
  };

  return (
    <>
      <h3>Enter product name:</h3>
      <input
        type="text"
        placeholder="Enter product name"
        value={name}
        onChange={(e) => setName(e.target.value)} // Controlled input
      />

      <button onClick={showProduct}>Display Products</button>

      {/* Display filtered products */}
      {item
        .filter((p) =>
          search ? p.pname.toLowerCase() === search.toLowerCase() : false
        )
        .map((p, index) => (
          <h2 key={index}>
            {p.pname}, {p.pcatg}, ₹{p.pprice}
          </h2>
        ))}
    </>
  );
}

export default Ecommerce;