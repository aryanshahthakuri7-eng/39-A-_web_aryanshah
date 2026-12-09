import Home from "./pages/Home";
import {Routes , Route} from "react-router-dom";
import Layout from "./components/layout/Layout";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Register from "./pages/Register";
//Here now we use routing properly.
//uing Routes and Route from "react-router-dom"

export default function App() {
  return(
    <Routes>
      <Route element={<Layout/>}>
        <Route path = "/" element = {<Home/>}/>
        <Route path = "/login" element = {<Login/>}/>
        <Route path = "/register" element = {<Register/>}/>
        <Route path = "*" element = {<NotFound/>}/>
      </Route>
    </Routes>
  );
}
