import { Routes, Route } from "react-router-dom";
import CityHomePage from "./pages/CityHomePage";

function App(){

  return (
    <Routes>
      <Route path="/" element={<CityHomePage/>}/>
    </Routes>

  )

}
export default App;