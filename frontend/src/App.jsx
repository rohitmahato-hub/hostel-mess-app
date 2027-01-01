import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import MessMenu from "./pages/MessMenu";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import StudentLayout from "./layouts/StudentLayout";

import "./App.css";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/student" element={<StudentLayout />}>
        <Route path="menu" element={<MessMenu />} />

          <Route
            path="dashboard"
            element={<StudentDashboard />}
          />

        </Route>

      </Routes>

    </BrowserRouter>

  );

}

export default App;