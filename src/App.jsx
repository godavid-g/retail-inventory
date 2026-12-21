import { useState } from "react";
import {
  restockProduct,
  sellProduct,
  isLowStock
} from "./inventory";
import "./App.css";

const inialProducts = [
  {id: 1, name:"keyborad", stock: 20},
  {id: 2, name:"Mouse", stock: 10},
  {id:3, name:"Monitor", stock: 4}
];

function App(){
  const [products, setProducts] = useState(inialProducts);
  const [error, setError] = useState("");
  function updateStock(id, action) {
    setError("");

    try{
      const updatedProducts = products.map(product => {
        if (product.id!==id) return product;

        const stock = action ==="restock"?restockProduct(product.stock, 1):sellProduct(product.stock, 1);
        return { ...product, stock};
      });

      setProducts(updatedProducts);  
    } catch (err) { 
        setError(err.message);
      }
    }


    const totalStock =  products.reduce(
      (total, product) => total +product.stock, 0
    );

    const lowStockCount = products.filter(
      product => isLowStock(product.stock)
    ).length;

    return(
      <main>
        <h1>Retail inventory Dashbord</h1>
        <p>Mointor stock and manage inventory transactions</p>
        <section className="summary">
          <div> Product: {products.length}</div>
          <div>Total Stock: {totalStock}</div>
          <div>Low stock: {lowStockCount}</div>
        </section>

        {error && <p className="error">{error}</p>}

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.stock}</td>
                <td>
                  {isLowStock(product.stock)?"Low Stock":"Avalilble"}
                </td>
                <td>
                  <button onClick={()=> 
                    updateStock(product.id, "restock")
                  }>Restock
                  </button>

                  <button onClick={() => 
                    updateStock(product.id, "sell")
                  }>
                    sell
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </main>
    )
  }

export default App;