# Week 6 — Introduction to React Programming (CN5006)

Lab tutorial: React Programming using Visual Studio Code.
Learning outcomes: create a React application, create a functional
component using properties (props), and add a click event to a
functional component.

## Files
- `MyApp.jsx` — Task 1: `Welcome` component, displays "Hello, {name}" using the `name` prop.
- `Product.jsx` — Task 2: `Product` component with `productName` and `price` props; user enters a VAT rate and clicks **Calculate VAT** to see the price including VAT (example: Laptop £800 + 20% VAT = £960).
- `DiscountCalculator.jsx` — Portfolio submission component (see explanation below).
- `main.jsx` — renders Welcome, Product and DiscountCalculator.

## How to run
```
npm create vite@latest my-app -- --template react
cd my-app
npm install
```
Copy the files into `src/`, then:
```
npm run dev
```
Open the address shown (usually http://localhost:5173).

## Portfolio explanation — DiscountCalculator (100–150 words)
The DiscountCalculator component is a React functional component that shows a
product's name and price and works out its price after a discount. The product
name and price are passed into the component as props from main.jsx, so the same
component can be reused for any product. The user types a discount percentage
into an input field, and this value is stored in state using the useState hook.
When the user clicks the "Calculate Discount" button, the button's onClick event
calls the calculateDiscount function. This function works out the discount amount
(price × discount ÷ 100) and subtracts it from the original price. The result is
saved in another state variable, and because React re-renders when state changes,
the discounted price is displayed on the webpage straight away.
