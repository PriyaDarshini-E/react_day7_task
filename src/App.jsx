import { BrowserRouter, Routes, Route } from "react-router-dom";
import Notes from "./Components/Notes";
import Process from "./Components/Process";
import Navbar from "./Components/Navbar";

const App = () => {
  return (
    <>
   
        <Navbar />
        <Routes>
          <Route path="/" element={<Notes />} />
          <Route path="/Process" element={<Process />} />
        </Routes>
       
      
    </>
  );
};

export default App;
