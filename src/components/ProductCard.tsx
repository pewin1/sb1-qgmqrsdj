import React from 'react';
import { Edit, Trash2, AlertTriangle, Package } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  stock: number;
  price: number;
  minStock: number;
  brand: string;
  code: string;
  image: string;
}

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (productId: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onEdit, onDelete }) => {
  const isLowStock = product.stock <= product.minStock;
  
  const getCategoryName = (category: string) => {
    const categories: { [key: string]: string } = {
      'engine': 'Motor',
      'brakes': 'Frenos',
      'electrical': 'Sistema Eléctrico',
      'body': 'Carrocería',
      'safety': 'Indumentaria'
    };
    return categories[category] || category;
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        {isLowStock && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs flex items-center space-x-1">
            <AlertTriangle className="h-3 w-3" />
            <span>Stock Bajo</span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 text-lg leading-tight">
            {product.name}
          </h3>
        </div>
        
        <div className="space-y-2 mb-4">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Marca:</span> {product.brand}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Código:</span> {product.code}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Categoría:</span> {getCategoryName(product.category)}
          </p>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Package className="h-4 w-4 text-gray-500" />
            <span className={`text-sm font-medium ${isLowStock ? 'text-red-600' : 'text-green-600'}`}>
              Stock: {product.stock}
            </span>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-gray-900">
              ${product.price.toLocaleString('es-AR')}
            </p>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <div className="flex space-x-2">
            <button 
              onClick={() => onEdit(product)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
              title="Editar producto"
            >
              <Edit className="h-4 w-4" />
            </button>
            <button 
              onClick={() => onDelete(product.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
              title="Eliminar producto"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          
          <div className="text-xs text-gray-500">
            Min: {product.minStock} unidades
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;