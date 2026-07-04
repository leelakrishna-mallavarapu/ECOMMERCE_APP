import React, { useState } from "react";

function Payment() {
  const [method, setMethod] = useState("COD");

  const handlePayment = () => {
    alert("Order Placed Successfully!");

    localStorage.removeItem("cart");
  };

  return (
    <div
      style={{
        width: "400px",
        margin: "40px auto",
        padding: "30px",
        boxShadow: "0 0 10px gray",
        borderRadius: "10px"
      }}
    >
      <h2>Payment</h2>

      <h3>Select Payment Method</h3>

      <label>
        <input
          type="radio"
          value="COD"
          checked={method === "COD"}
          onChange={(e) => setMethod(e.target.value)}
        />
        Cash on Delivery
      </label>

      <br /><br />

      <label>
        <input
          type="radio"
          value="UPI"
          checked={method === "UPI"}
          onChange={(e) => setMethod(e.target.value)}
        />
        UPI
      </label>

      <br /><br />

      <label>
        <input
          type="radio"
          value="Card"
          checked={method === "Card"}
          onChange={(e) => setMethod(e.target.value)}
        />
        Credit / Debit Card
      </label>

      <br /><br />

      {method === "UPI" && (
        <>
          <input
            type="text"
            placeholder="Enter UPI ID"
            style={{ width: "100%", padding: "10px" }}
          />
          <br /><br />
        </>
      )}

      {method === "Card" && (
        <>
          <input
            type="text"
            placeholder="Card Number"
            style={{ width: "100%", padding: "10px" }}
          />

          <br /><br />

          <input
            type="text"
            placeholder="Expiry MM/YY"
            style={{ width: "100%", padding: "10px" }}
          />

          <br /><br />

          <input
            type="password"
            placeholder="CVV"
            style={{ width: "100%", padding: "10px" }}
          />

          <br /><br />
        </>
      )}

      <button
        onClick={handlePayment}
        style={{
          width: "100%",
          padding: "12px",
          background: "green",
          color: "white",
          border: "none",
          fontSize: "18px",
          cursor: "pointer"
        }}
      >
        Place Order
      </button>
    </div>
  );
}

export default Payment;