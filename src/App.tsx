import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleLogin = (username: string, password: string) => {
    // Simulación de autenticación
    if (username === 'admin' && password === '123456') {
      setIsAuthenticated(true);
      setShowLogin(false);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (isAuthenticated) {
    return <Dashboard onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onLoginClick={() => setShowLogin(true)} />
      
      {showLogin ? (
        <Login
          onLogin={handleLogin}
          onClose={() => setShowLogin(false)}
        />
      ) : (
        <>
          <Hero onLoginClick={() => setShowLogin(true)} />
          <Services />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;