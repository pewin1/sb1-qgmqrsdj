import React from 'react';
import { Shield, Zap, Award } from 'lucide-react';

interface HeroProps {
  onLoginClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onLoginClick }) => {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white py-20">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative container mx-auto px-4 text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-6">
          Repuestos y <span className="text-orange-400">Accesorios</span>
          <br />para tu Moto
        </h2>
        <p className="text-xl md:text-2xl mb-8 text-gray-300">
          La mayor variedad en repuestos originales y alternativos, 
          indumentaria de seguridad y accesorios para motociclistas.
        </p>
        
        <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-6 mb-12">
          <button
            onClick={onLoginClick}
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Ver Inventario Completo
          </button>
          <button className="border-2 border-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200">
            Solicitar Cotización
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <Shield className="h-12 w-12 text-orange-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Garantía Asegurada</h3>
            <p className="text-gray-300">Todos nuestros productos cuentan con garantía oficial</p>
          </div>
          <div className="text-center">
            <Zap className="h-12 w-12 text-orange-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Entrega Rápida</h3>
            <p className="text-gray-300">Despacho inmediato en productos en stock</p>
          </div>
          <div className="text-center">
            <Award className="h-12 w-12 text-orange-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Calidad Premium</h3>
            <p className="text-gray-300">Solo trabajamos con marcas reconocidas del mercado</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;