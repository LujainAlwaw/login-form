// import { useState } from 'react'

// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
      
//     </>
//   )
// }

// export default App
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import routes from "./routes";
import Layout from "./components/common/layout";

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <h2>not page</h2>,
    children: routes,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
