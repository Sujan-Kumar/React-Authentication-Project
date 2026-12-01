import {createRoutesFromElements, createBrowserRouter,Route} from "react-router-dom";
import Login from "./pages/Login";
import App from "./App";
import Home from "./pages/Home";


const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<App></App>}></Route>
      <Route path="/login" element={<Login></Login>}></Route>
      <Route path="/home" element={<Home></Home>}></Route>
    </>
  )
);

export default router;