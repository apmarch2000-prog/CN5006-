# Week 9 — Full React Employee Management System (CN5006)

Full-stack app: React + Vite frontend, Express + Node.js backend,
MongoDB with Mongoose, REST API, Fetch API and React Router.

## Structure
```
ReactApp/
  backend/Server.js        Express REST API (port 5000)
  frontend/src/
    AddEmp.jsx             Add Employee form (POST /api/persons)
    EmpList.jsx            Employee List table (GET /api/persons)
    EmpUpdate.jsx          Update salaries by gender (PUT /api/persons/update-salary)
    EmpCount.jsx           Portfolio task: total employee count (GET /api/persons/count)
    MyApp.jsx              Navigation + Routes
    main.jsx               Renders MyApp inside BrowserRouter
```

## How to run
Backend:
```
cd backend
npm init -y
npm install express mongoose cors
```
Put your own MongoDB Atlas connection string in `Server.js` (MONGO_URI), then:
```
node Server.js
```
Frontend:
```
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install react-router-dom
npm run dev
```

## Backend API
- `POST /api/persons` — insert one employee (name, age, gender, salary)
- `GET /api/persons` — all employees, sorted by salary
- `GET /api/persons/count` — `{ totalDocuments: n }`
- `PUT /api/persons/update-salary` — updateMany: set a new salary for all employees of one gender

## Portfolio note — the EmpCount component (my understanding)
The backend already counts employees with the `GET /api/persons/count` endpoint,
which uses Mongoose `countDocuments()` and returns the result as JSON in the form
`{ totalDocuments: number }`. My new React functional component `EmpCount.jsx`
retrieves this value and displays it in the user interface. It uses the
`useState` hook to store the count (starting as `null`, which shows a
"Loading..." message), and the `useEffect` hook to run the Fetch API call once,
when the component first appears on the screen. The fetch sends a GET request to
`http://localhost:5000/api/persons/count`; the JSON response is read with
`response.json()`, and `data.totalDocuments` is saved into state with
`setCount(...)`. Because React re-renders whenever state changes, the total then
appears on the page automatically, inside a sentence "There are N employees in
the database." If the server is not running, the catch block stores an error
message instead, so the user sees "Unable to connect to server" rather than a
broken page. This shows the typical full-stack data flow: the React component
asks the Express REST API, Express asks MongoDB through Mongoose, and the answer
travels back as JSON and is displayed by React.
