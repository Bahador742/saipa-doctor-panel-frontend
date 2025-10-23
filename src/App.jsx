import { Route, Routes, BrowserRouter } from "react-router-dom";
import DoctorPanel from "./pages/doctorPanel";
import DrugStore from "./pages/drugStore";
import Auth from "./pages/auth";
import DrugStoreLogin from "./pages/drugstoreLogin";
import Context from "./context";
import DoctorLogin from "./pages/doctorLogin";

function App() {
  return (
    <>
      <Context.Provider value={{ baseURL: "http://87.248.156.231:9222" }}>
        <BrowserRouter>
          <Routes>
            <Route path="/doctor" element={<DoctorPanel />} />
            <Route path="/drugstore" element={<DrugStore />} />
            <Route path="/" element={<Auth />} />
            <Route path="/doctorLogin" element={<DoctorLogin />} />
            <Route path="/drugstoreLogin" element={<DrugStoreLogin />} />
          </Routes>
        </BrowserRouter>
      </Context.Provider>
    </>
  );
}

export default App;
