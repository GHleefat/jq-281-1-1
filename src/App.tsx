import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';
import { usePersistSync } from '@/store/useCurrencyStore';

function AppContent() {
  usePersistSync();
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
