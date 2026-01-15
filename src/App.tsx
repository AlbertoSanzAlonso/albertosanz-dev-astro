
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Ecommerce from './pages/demos/Ecommerce';
import Chatbot from './pages/demos/Chatbot';
import Dashboard from './pages/demos/Dashboard';

function App() {
    return (
        <ThemeProvider>
            <Router>
                <div className="min-h-screen flex flex-col bg-background text-text transition-colors duration-300">
                    <Navbar />
                    <main className="flex-1 pt-16">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/about" element={<About />} />
                            <Route path="/projects" element={<Projects />} />
                            <Route path="/contact" element={<Contact />} />

                            {/* Demo Routes */}
                            <Route path="/demos/ecommerce" element={<Ecommerce />} />
                            <Route path="/demos/chatbot" element={<Chatbot />} />
                            <Route path="/demos/dashboard" element={<Dashboard />} />
                        </Routes>
                    </main>
                    <Footer />
                </div>
            </Router>
        </ThemeProvider>
    );
}

export default App;
