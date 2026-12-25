import { useState } from "react";

// Task 2: Functional component using props and HTML elements.
// Receives productName and price as props. The user enters a VAT
// rate (%) and clicks "Calculate VAT" to see the price including VAT.
function Product(props) {
  const [vatRate, setVatRate] = useState("");
  const [totalPrice, setTotalPrice] = useState(null);

  const calculateVAT = () => {
    const vat = (props.price * Number(vatRate)) / 100;
    setTotalPrice(props.price + vat);
  };

  return (
    <div>
      <h2>Product Details</h2>
      <p>
        <label>Product Name: </label>
        {props.productName}
      </p>
      <p>
        <label>Price: £</label>
        {props.price}
      </p>
      <p>
        <label>VAT Rate (%): </label>
        <input
          type="number"
          value={vatRate}
          onChange={(e) => setVatRate(e.target.value)}
          placeholder="Enter VAT rate"
        />
      </p>
      <button type="button" onClick={calculateVAT}>
        Calculate VAT
      </button>
      {totalPrice !== null && (
        <p>
          Price including VAT: <strong>£{totalPrice.toFixed(2)}</strong>
        </p>
      )}
    </div>
  );
}

export default Product;
