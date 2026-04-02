import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import DashboardLayout from './layouts/DashboardLayout'
import Home from './pages/Home'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import PublicPortal from './pages/PublicPortal'
import AdminDashboard from './pages/admin/Dashboard'
import AdminTenders from './pages/admin/Tenders'
import ContractorDashboard from './pages/contractor/Dashboard'
import ContractorTenders from './pages/contractor/Tenders'
import TenderDetails from './pages/tender/TenderDetails'
import BidSubmission from './pages/bid/BidSubmission'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/public-portal" element={<PublicPortal />} />
        <Route path="/tender/:id" element={<TenderDetails />} />
      </Route>
      
      <Route element={<DashboardLayout />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/tenders" element={<AdminTenders />} />
        <Route path="/contractor/dashboard" element={<ContractorDashboard />} />
        <Route path="/contractor/tenders" element={<ContractorTenders />} />
        <Route path="/contractor/bid" element={<BidSubmission />} />
      </Route>
    </Routes>
  )
}

export default App
