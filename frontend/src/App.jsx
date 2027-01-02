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
import AdminLayout from "./layouts/AdminLayout";
import ManageMeals from "./pages/ManageMeals";
import AdminFeedback from "./pages/AdminFeedback";
import AdminComplaints from "./pages/AdminComplaints";

import "./App.css";

function App() {

  return (

    <BrowserRouter>

      <Routes>
        <Route path="/admin" element={<AdminLayout />}>

          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />
          <Route
            path="meals"
            element={<ManageMeals />}
          />
          <Route
            path="feedback"
            element={<AdminFeedback />}
          />
          <Route
            path="complaints"
            element={<AdminComplaints />}
          />

        </Route>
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