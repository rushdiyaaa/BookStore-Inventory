import Header from "./components/header";
import Footer from "./components/footer";
import HomePage from "./pages/HomePage";
import AddBook from "./pages/AddBook";
import { BrowserRouter as Router , Routes , Route  } from "react-router-dom";
import {ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './App.css'

const App = () => {
  return(
    <Router>
      <div className="d-flex flex-column min-vh-100 vw-100"> 
    <Header></Header>
    <div className="custom-color flex-fill">
    <Routes>
      <Route path="/"  element={<HomePage/>}/>
      <Route path="/add-book"  element={<AddBook/>}/>
    </Routes>
    <ToastContainer position= "top-center" autoClose={3000}/>
    </div>
    
      <Footer></Footer>
    
    </div>
    </Router>
  )
}

export default App