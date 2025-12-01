import Booklist from "./components/Booklist"
import './components/style.css'
import Header from "./components/Header";
import { Outlet } from "react-router-dom";
function App() {
 

  return (
    <>
      <Header/>
      
     <Outlet/> {/*show all components based on path and won't appear in inspect */}
    </>
  )
}

export default App
