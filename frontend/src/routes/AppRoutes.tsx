import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Artists from "../pages/Artists";
import Events from "../pages/Events";

import Dashboard from "../pages/admin/Dashboard";
import PendingArtists from "../pages/admin/PendingArtists";
import CreateEvent from "../pages/admin/CreateEvent";
import AssignArtistToEvent from "../pages/admin/AssignArtistToEvent";
import ManageEvents from "../pages/admin/ManageEvents";
import ManageArtists from "../pages/admin/ManageArtists";

import Navbar from "../components/Navbar";
import ProtectedRoute from "../components/ProtectedRoute";

import MyProfile from "../pages/MyProfile";

const AppRoutes = () => {
  return (
    <>
      <Navbar />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/artists" element={<Artists />} />
        <Route path="/events" element={<Events />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ARTIST ROUTES */}
        <Route
          path="/my-profile"
          element={
            <ProtectedRoute>
              <MyProfile />
            </ProtectedRoute>
          }
        />

        {/* ADMIN ROUTES */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/pending-artists"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <PendingArtists />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/create-event"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <CreateEvent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/assign-artist"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <AssignArtistToEvent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/manage-events"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <ManageEvents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/artists"
          element={
            <ProtectedRoute requiredRole="ADMIN">
              <ManageArtists />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

export default AppRoutes;