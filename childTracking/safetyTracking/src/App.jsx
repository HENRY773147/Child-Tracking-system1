import { BrowserRouter,Routes,Route} from "react-router-dom";
import Tracking from './components/tracking';
import Inform from './components/inform';
function App() {
  return (
   <BrowserRouter>
   <Routes>
    <Route path="/tracking" element={<Tracking />} />
    <Route path="/Inform" element={<Inform />} />
       
   </Routes>
   </BrowserRouter>
  )
}

export default App

