import {createRoutesFromElements, createBrowserRouter,Route} from "react-router-dom";
import Registration from "./pages/Registration";
import Login from "./pages/Login";
import App from "./App";


const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<App></App>}></Route>
      <Route path="/login" element={<Login></Login>}></Route>
    </>
  )
);

export default router;