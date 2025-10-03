import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Stages from './pages/Stages';
import FAQ from './pages/FAQ';
import Documents from './pages/Documents';
import Procedures from './pages/Procedures';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query);
    // Here you could implement search functionality
    // For now, we'll just log the search query
    console.log('Searching for:', query);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 arabic-content">
        <Header onSearch={handleSearch} />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stages" element={<Stages />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/procedures" element={<Procedures />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
