// App.jsx
// Central React Router configuration for CampusGigs.
// Organizes public routes, protected dashboard routes (with DashboardLayout sidebar),
// backward-compatible redirects, and a 404 NotFound fallback.

import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DashboardLayout from './components/DashboardLayout';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import ExploreGigs from './pages/ExploreGigs';
import GigDetails from './pages/GigDetails';
import CreateGig from './pages/CreateGig';
import PostRequirement from './pages/PostRequirement';
import RequirementDetails from './pages/RequirementDetails';
import BrowseStudents from './pages/BrowseStudents';
import StudentProfile from './pages/StudentProfile';
import MyProposals from './pages/MyProposals';
import ProposalDetails from './pages/ProposalDetails';
import MyOrders from './pages/MyOrders';
import OrderDetails from './pages/OrderDetails';
import MyGigs from './pages/MyGigs';
import SavedGigs from './pages/SavedGigs';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import EditProfile from './pages/EditProfile';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import { useAuth } from './context/AuthContext';

// Protects private pages and remembers where the student wanted to go before logging in
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="section container" style={{ textAlign: 'center' }}>
        Loading your account...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

// Wraps dashboard pages with both authentication protection and the persistent sidebar
const DashboardRoute = ({ children }) => (
  <ProtectedRoute>
    <DashboardLayout>{children}</DashboardLayout>
  </ProtectedRoute>
);

// Helper redirects for legacy dynamic URLs
const LegacyStudentRedirect = () => {
  const { id } = useParams();
  return <Navigate to={`/talent/${id}`} replace />;
};

const LegacyEditGigRedirect = () => {
  const { id } = useParams();
  return <Navigate to={`/gigs/${id}/edit`} replace />;
};

const MyProfilePage = () => {
  const { user } = useAuth();
  return <StudentProfile profileIdOverride={user?._id} />;
};

const App = () => {
  const { user } = useAuth();

  return (
    <div className="app-layout">
      <Navbar />

      <main className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route
            path="/register"
            element={<Navigate to="/register/student" replace />}
          />
          <Route path="/register/:role" element={user ? <Navigate to="/dashboard" replace /> : <Register />} />
          <Route
            path="/login"
            element={<Navigate to="/login/student" replace />}
          />
          <Route path="/login/:role" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />

          <Route path="/gigs" element={<ExploreGigs />} />
          <Route path="/gigs/:id" element={<GigDetails />} />
          <Route path="/talent" element={<BrowseStudents />} />
          <Route path="/talent/:id" element={<StudentProfile />} />
          <Route path="/requirements" element={<Navigate to="/gigs" replace />} />
          <Route path="/requirements/:id" element={<RequirementDetails />} />

          {/* Protected Student Dashboard Routes (Consistent Sidebar) */}
          <Route path="/dashboard" element={<DashboardRoute><Dashboard /></DashboardRoute>} />
          <Route path="/profile" element={<DashboardRoute><MyProfilePage /></DashboardRoute>} />
          <Route path="/profile/edit" element={<DashboardRoute><EditProfile /></DashboardRoute>} />
          <Route path="/dashboard/gigs" element={<DashboardRoute><MyGigs /></DashboardRoute>} />
          <Route path="/gigs/create" element={<DashboardRoute><CreateGig /></DashboardRoute>} />
          <Route path="/gigs/:id/edit" element={<DashboardRoute><CreateGig /></DashboardRoute>} />
          <Route path="/requirements/create" element={<DashboardRoute><PostRequirement /></DashboardRoute>} />
          <Route path="/proposals" element={<DashboardRoute><MyProposals /></DashboardRoute>} />
          <Route path="/proposals/:id" element={<DashboardRoute><ProposalDetails /></DashboardRoute>} />
          <Route path="/orders" element={<DashboardRoute><MyOrders /></DashboardRoute>} />
          <Route path="/orders/:id" element={<DashboardRoute><OrderDetails /></DashboardRoute>} />
          <Route path="/messages" element={<Navigate to="/notifications" replace />} />
          <Route path="/notifications" element={<DashboardRoute><Notifications /></DashboardRoute>} />
          <Route path="/saved-gigs" element={<DashboardRoute><SavedGigs /></DashboardRoute>} />
          <Route path="/settings" element={<DashboardRoute><Settings /></DashboardRoute>} />

          {/* Backward-Compatible Redirects */}
          <Route path="/students" element={<Navigate to="/talent" replace />} />
          <Route path="/students/:id" element={<LegacyStudentRedirect />} />
          <Route path="/create-gig" element={<Navigate to="/gigs/create" replace />} />
          <Route path="/edit-gig/:id" element={<LegacyEditGigRedirect />} />
          <Route path="/post-requirement" element={<Navigate to="/requirements/create" replace />} />
          <Route path="/edit-profile" element={<Navigate to="/profile/edit" replace />} />

          {/* 404 Not Found */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
