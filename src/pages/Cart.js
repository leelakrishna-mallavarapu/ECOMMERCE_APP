import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(cart);
  }, []);

  const deleteItem = (index) => {
    const updatedCart = [...cartItems];
    updatedCart.splice(index, 1);

    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ textAlign: "center" }}>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h2 style={{ textAlign: "center" }}>Cart is Empty</h2>
      ) : (
        <>
          <table
            border="1"
            cellPadding="10"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "center",
            }}
          >
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Image</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>${item.price}</td>

                  <td>
                    <img
                      src={item.image}
                      alt={item.name}
                      width="80"
                      height="80"
                    />
                  </td>

                  <td>
                    <button
                      onClick={() => deleteItem(index)}
                      style={{
                        background: "red",
                        color: "white",
                        border: "none",
                        padding: "8px 15px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 style={{ marginTop: "20px" }}>
            Total: ${total}
          </h2>

          <button
            onClick={() => navigate("/payment")}
            style={{
              padding: "12px 30px",
              background: "green",
              color: "white",
              border: "none",
              cursor: "pointer",
              marginTop: "20px",
              borderRadius: "5px",
              fontSize: "18px",
            }}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;