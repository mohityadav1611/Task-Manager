import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ExpiredLink from "./pages/ExpiredLink";
import DashBoard from "./pages/DashBoard";
import Profile from "./userManagement/Profile";
import UserListPage from "./userManagement/users";
import Country from "./cityManagement/Country";
import State from "./cityManagement/State";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/ForgotPassword" element={<ForgotPassword/>} />
        <Route path="/ResetPassword" element={<ResetPassword/>} />
        <Route path="/ExpiredLink" element={<ExpiredLink/>} />
        <Route path="/DashBoard" element={<DashBoard/>} />
        <Route path="/Profile" element={<Profile/>} />
        <Route path="/users" element={<UserListPage/>} />
        <Route path="/Country" element={<Country/>} />
        <Route path="/State" element={<State/>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
