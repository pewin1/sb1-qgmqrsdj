import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Información de Contacto */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-orange-400">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-orange-400" />
                <span>Av. Corrientes 1234, CABA</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-orange-400" />
                <span>+54 11 4567-8900</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-orange-400" />
                <span>info@motorepuestos.com</span>
              </div>
            </div>
          </div>

          {/* Horarios */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-orange-400">Horarios</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-orange-400" />
                <div>
                  <p>Lunes a Viernes</p>
                  <p className="text-sm text-gray-400">8:00 - 18:00</p>
                </div>
              </div>
              <div className="text-sm text-gray-400 ml-8">
                <p>Sábados: 9:00 - 13:00</p>
                <p>Domingos: Cerrado</p>
              </div>
            </div>
          </div>

          {/* Enlaces Rápidos */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-orange-400">Enlaces</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Sobre Nosotros</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Catálogo</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Servicios</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Garantías</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Redes Sociales */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-orange-400">Síguenos</h3>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-orange-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-orange-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-orange-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm text-gray-400 mt-4">
              Mantente actualizado con nuestras ofertas y nuevos productos
            </p>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2025 MotoRepuestos. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;