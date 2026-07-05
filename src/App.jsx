import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Calculator from './pages/Calculator';
import Tracker from './pages/Tracker';
import Exercises from './pages/Exercises';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/tracker" element={<Tracker />} />
        <Route path="/exercises" element={<Exercises />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
