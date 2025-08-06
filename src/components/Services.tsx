import React from 'react';
import { Settings, ShieldCheck, Truck, Users } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Settings,
      title: 'Repuestos Originales',
      description: 'Amplio stock de repuestos originales para todas las marcas de motocicletas. Honda, Yamaha, Suzuki, Kawasaki y más.',
      image: 'https://images.pexels.com/photos/3612932/pexels-photo-3612932.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      icon: ShieldCheck,
      title: 'Indumentaria de Seguridad',
      description: 'Cascos, chaquetas, guantes, botas y protecciones de las mejores marcas para tu seguridad en la ruta.',
      image: 'https://images.pexels.com/photos/1619844/pexels-photo-1619844.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      icon: Truck,
      title: 'Distribución Nacional',
      description: 'Enviamos a todo el país. Entrega rápida y segura con seguimiento online de tu pedido.',
      image: 'https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&w=500'
    },
    {
      icon: Users,
      title: 'Asesoramiento Técnico',
      description: 'Nuestro equipo de expertos te ayuda a encontrar exactamente lo que necesitas para tu moto.',
      image: 'https://images.pexels.com/photos/2116475/pexels-photo-2116475.jpeg?auto=compress&cs=tinysrgb&w=500'
    }
  ];

  return (
    <section id="servicios" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ofrecemos una amplia gama de productos y servicios para mantener tu moto en perfecto estado
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-lg mb-4">
                  <service.icon className="h-6 w-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;