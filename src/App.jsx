import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DashboardLayout from "./layout/DashboardLayout";

function App() {
  return (
    <DashboardLayout>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </DashboardLayout>
  );
}

export default App;
