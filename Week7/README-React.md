# Week 7 - Introduction to React Programming (added notes)

Student: Anil Pariyar. Module: CN5006.
Lab: React Programming using Visual Studio Code (Vite).

## What the lab asked
- Set up a React app with Vite and run it.
- Task 1: a functional component `Welcome` that takes a `name` prop and
  displays "Hello, {name}".
- Task 2: a `Product` component with `productName` and `price` props. The
  user types a VAT rate and clicks Calculate VAT to see the price with VAT
  (example: Laptop 800 + 20% VAT = 960).
- Portfolio submission: `DiscountCalculator.jsx`, a screenshot, and a short
  explanation of 100-150 words.

## Files in this folder
- `DiscountCalculator.jsx` - the portfolio component (already in the repo).
- `Product.jsx` - Task 2, the VAT calculator (already in the repo).
- `Main.jsx` - renders the Welcome component (already in the repo).
- `MyApp.jsx` - ADDED: the Welcome component file. Main.jsx imports it,
  but the file was missing at this level of the folder.
- `my-react-app/` and `week7-react/` - the Vite projects created in the lab.

## How to run
```
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```
Copy the .jsx files into the src folder first.

## Portfolio explanation - DiscountCalculator (100-150 words)
The DiscountCalculator component is a React functional component. It shows
a product name and a price. The product name and price come from props, so
the same component can be used for many products. The user types a
discount percentage in an input box. When the user clicks the Calculate
Discount button, the onClick event runs the calculateDiscount function.
The function first finds the discount amount. It does price multiplied by
discount and divided by 100. Then it takes this amount away from the
price. The answer is written on the page in the discountMessage paragraph,
so the user can see the new discounted price. This component is simple,
but it shows props, events and page updates in React.

## Screenshots still needed (Anil must capture these himself)
- The DiscountCalculator showing the product name and price, the discount
  percentage typed in, and the discounted price after clicking the button.
- The Product component showing the price including VAT.
- The Welcome component showing "Hello, James".
