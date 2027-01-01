import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Complaints from "./pages/Complaints";
import Feedback from "./pages/Feedback";
import MessMenu from "./pages/MessMenu";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import StudentLayout from "./layouts/StudentLayout";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";

function App() {

  return (

    <BrowserRouter>

      <Routes>
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        <Route path="/" element={<Login />} />

        <Route path="/student" element={<StudentLayout />}>
        <Route path="menu" element={<MessMenu />} />
        <Route path="complaints" element={<Complaints />} />
        <Route path="feedback" element={<Feedback />} />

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