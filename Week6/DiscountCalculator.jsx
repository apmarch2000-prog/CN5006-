import { useState } from "react";

// Portfolio submission component for Week 6.
// Displays a product name and price (from props). The user enters a
// discount percentage and clicks the button to calculate and display
// the discounted price.
function DiscountCalculator(props) {
  const [discountRate, setDiscountRate] = useState("");
  const [discountedPrice, setDiscountedPrice] = useState(null);

  const calculateDiscount = () => {
    const discount = (props.price * Number(discountRate)) / 100;
    setDiscountedPrice(props.price - discount);
  };

  return (
    <div>
      <h2>Discount Calculator</h2>
      <p>
        <label>Product Name: </label>
        {props.productName}
      </p>
      <p>
        <label>Price: £</label>
        {props.price}
      </p>
      <p>
        <label>Discount (%): </label>
        <input
          type="number"
          value={discountRate}
          onChange={(e) => setDiscountRate(e.target.value)}
          placeholder="Enter discount %"
        />
      </p>
      <button type="button" onClick={calculateDiscount}>
        Calculate Discount
      </button>
      {discountedPrice !== null && (
        <p>
          Discounted Price: <strong>£{discountedPrice.toFixed(2)}</strong>
        </p>
      )}
    </div>
  );
}

export default DiscountCalculator;
