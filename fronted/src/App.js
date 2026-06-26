import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import AuthProvider from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
//admin
import AdminSidebar from "./pages/admin/sidebar";
import AdminHeader from "./pages/admin/header";
import Login from "./pages/admin/login";
import Registration from "./pages/admin/registration";
import AdminDashboard from "./pages/admin/adminDashboard";
import AddJob from "./pages/admin/add-job";
import ViewJob from "./pages/admin/view-job";
import UpdateJob from "./pages/admin/update-job";

//user
import UserDashboard from "./pages/user/userDashboard";
import UserSidebar from "./pages/user/sidebar";
import UserHeader from "./pages/user/header";
import AddResume from "./pages/user/add-resume";
import ViewResume from "./pages/user/view-resume";
import UpdateResume from "./pages/user/update-resume";
import AddApplication from "./pages/user/add-application";
import ViewApplication from "./pages/user/view-application";
import UpdateApplication from "./pages/user/update-application";
import AddSkill from "./pages/user/add-skill";
import ViewSkill from "./pages/user/view-skill";
import UpdateSkill from "./pages/user/update-skill";
import AddExperience from "./pages/user/add-experience";
import ViewExperience from "./pages/user/view-experience";
import UpdateExperience from "./pages/user/update-experience";
import AddEducation from "./pages/user/add-education";
import ViewEducation from "./pages/user/view-education";
import UpdateEducation from "./pages/user/update-education";



function AppContent() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [headerOpen, setHeaderOpen] = React.useState(false);

  const location = useLocation();
  const hideSidebarPath = ["/", "/admin/login", "/admin/registration"];
  const hideHeaderPath = ["/", "/admin/login", "/admin/registration"];

  const isShouldHideSidebar = hideSidebarPath.includes(location.pathname.toLocaleLowerCase());
  const isShouldHideHeader = hideHeaderPath.includes(location.pathname.toLocaleLowerCase());

  const isAdminRoute = location.pathname.startsWith("/admin");
  const isUserRoute = location.pathname.startsWith("/user")

  return (

    <AuthProvider>

      {!isShouldHideSidebar && isAdminRoute && (<AdminSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />)}
      {!isShouldHideSidebar && isUserRoute && (<UserSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />)}

	      {!isShouldHideHeader && isAdminRoute && (<AdminHeader headerOpen={headerOpen} setHeaderOpen={setHeaderOpen} />)}
      {!isShouldHideHeader && isUserRoute && (<UserHeader headerOpen={headerOpen} setHeaderOpen={setHeaderOpen} />)}
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/registration" element={<Registration />} />
        {/* admin */}
        <Route path="/admin/adminDashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/add-job" element={<ProtectedRoute><AddJob /></ProtectedRoute>} />
        <Route path="/admin/view-job" element={<ProtectedRoute><ViewJob /></ProtectedRoute>} />
        <Route path="/admin/update-job/:id" element={<ProtectedRoute><UpdateJob /></ProtectedRoute>} />

        {/* user */}
        <Route path="/user/userDashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
        <Route path="/user/add-resume" element={<ProtectedRoute><AddResume /></ProtectedRoute>} />
        <Route path="/user/view-resume" element={<ProtectedRoute><ViewResume /></ProtectedRoute>} />
        <Route path="/user/update-resume/:id" element={<ProtectedRoute><UpdateResume /></ProtectedRoute>} />

        <Route path="/user/add-application" element={<ProtectedRoute><AddApplication /></ProtectedRoute>} />
        <Route path="/user/view-application" element={<ProtectedRoute><ViewApplication /></ProtectedRoute>} />
        <Route path="/user/update-application/:id" element={<ProtectedRoute><UpdateApplication /></ProtectedRoute>} />
        <Route path="/user/add-skill" element={<ProtectedRoute><AddSkill /></ProtectedRoute>} />
        <Route path="/user/view-skill" element={<ProtectedRoute><ViewSkill /></ProtectedRoute>} />
        <Route path="/user/update-skill/:id" element={<ProtectedRoute><UpdateSkill /></ProtectedRoute>} />

        <Route path="/user/add-experience" element={<ProtectedRoute><AddExperience /></ProtectedRoute>} />
        <Route path="/user/view-experience" element={<ProtectedRoute><ViewExperience /></ProtectedRoute>} />
        <Route path="/user/update-experience/:id" element={<ProtectedRoute><UpdateExperience /></ProtectedRoute>} />
        <Route path="/user/add-education" element={<ProtectedRoute><AddEducation /></ProtectedRoute>} />
        <Route path="/user/view-education" element={<ProtectedRoute><ViewEducation /></ProtectedRoute>} />
        <Route path="/user/update-education/:id" element={<ProtectedRoute><UpdateEducation /></ProtectedRoute>} />


      </Routes>
    </AuthProvider>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}
export default App;

