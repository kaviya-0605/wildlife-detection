import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import LiveMonitoring from './pages/LiveMonitoring';
// import Alerts from './pages/Alerts';
import History from './pages/History';
import Analytics from './pages/Analytics';
import MapView from './pages/MapView';
// import Settings from './pages/Settings';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/monitoring" element={<LiveMonitoring />} />
          {/* <Route path="/alerts" element={<Alerts />} /> */}
          <Route path="/history" element={<History />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/map" element={<MapView />} />
          {/* <Route path="/settings" element={<Settings />} /> */}
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
