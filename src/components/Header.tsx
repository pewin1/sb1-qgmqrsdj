import React from 'react';
import { Wrench, Phone, Mail } from 'lucide-react';

interface HeaderProps {
  onLoginClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLoginClick }) => {
  return (
    <header className="bg-slate-900 text-white">
      {/* Top bar */}
      <div className="bg-slate-800 py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>+54 11 4567-8900</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>info@motorepuestos.com</span>
            </div>
          </div>
          <button
            onClick={onLoginClick}
            className="bg-orange-600 hover:bg-orange-700 px-4 py-1 rounded-md transition-colors duration-200"
          >
            Acceso Inventario
          </button>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <Wrench className="h-8 w-8 text-orange-500" />
          <div>
            <h1 className="text-2xl font-bold">MotoRepuestos</h1>
            <p className="text-sm text-gray-300">Tu taller de confianza</p>
          </div>
        </div>

        <nav className="hidden md:flex space-x-8">
          <a href="#inicio" className="hover:text-orange-400 transition-colors duration-200">Inicio</a>
          <a href="#servicios" className="hover:text-orange-400 transition-colors duration-200">Servicios</a>
          <a href="#productos" className="hover:text-orange-400 transition-colors duration-200">Productos</a>
          <a href="#contacto" className="hover:text-orange-400 transition-colors duration-200">Contacto</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;