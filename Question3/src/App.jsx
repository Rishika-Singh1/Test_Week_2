import { useState } from "react";

function App() {
  const products = [
    { id: 1, name: "Mobile", price: 15000 },
    { id: 2, name: "Fridge", price: 10000 },
    { id: 3, name: "AC", price: 30000 },
  ];

  const [cartItems, setCartItems] = useState([]);
  const [totalValue, setTotalValue] = useState(0);

  const toggleCart = (product) => {
    const isInCart = cartItems.includes(product.id);

    if (isInCart) {
      setCartItems(cartItems.filter((id) => id !== product.id));
      setTotalValue((prev) => prev - product.price);
    } else {
      setCartItems([...cartItems, product.id]);
      setTotalValue((prev) => prev + product.price);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        backgroundColor: "#ffffff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          textAlign: "center",
        }}
      >
        <h1 style={{ marginBottom: "20px" }}>Product List</h1>

        <table
          border="1"
          cellPadding="10"
          style={{
            borderCollapse: "collapse",
            margin: "0 auto",
            minWidth: "350px",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f2f2f2" }}>
              <th>Product Name</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>
                  <button
                    onClick={() => toggleCart(item)}
                    style={{
                      padding: "6px 12px",
                      cursor: "pointer",
                      backgroundColor: cartItems.includes(item.id)
                        ? "#ff4d4d"
                        : "#4CAF50",
                      color: "#ffffff",
                      border: "none",
                      borderRadius: "4px",
                    }}
                  >
                    {cartItems.includes(item.id)
                      ? "Remove from Cart"
                      : "Add to Cart"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div
          style={{
            marginTop: "20px",
            backgroundColor: "#eeeeee",
            padding: "12px 20px",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          Total Price: {totalValue}
        </div>
      </div>
    </div>
  );
}

export default App;
