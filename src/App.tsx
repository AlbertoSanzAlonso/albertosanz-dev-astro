
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingLogo from './components/FloatingLogo';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';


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


                        </Routes>
                    </main>
                    <Footer />
                    <FloatingLogo />
                </div>
            </Router>
        </ThemeProvider>
    );
}

export default App;
