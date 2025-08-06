import React, { useState } from 'react';
import { Search, Filter, Plus, Edit, Trash2, Package } from 'lucide-react';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';

const Inventory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [products, setProducts] = useState([

    {
      id: 1,
      name: 'Kit de Embrague Honda CB 250',
      category: 'engine',
      stock: 15,
      price: 89500,
      minStock: 5,
      brand: 'Honda',
      code: 'HN-CB250-EMB-001',
      image: 'https://images.pexels.com/photos/3612932/pexels-photo-3612932.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 2,
      name: 'Pastillas de Freno Yamaha YBR 125',
      category: 'brakes',
      stock: 32,
      price: 12500,
      minStock: 10,
      brand: 'Yamaha',
      code: 'YM-YBR125-PAD-002',
      image: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 3,
      name: 'Casco Integral Shoei RF-1400',
      category: 'safety',
      stock: 8,
      price: 450000,
      minStock: 3,
      brand: 'Shoei',
      code: 'SH-RF1400-CSC-003',
      image: 'https://images.pexels.com/photos/1619844/pexels-photo-1619844.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 4,
      name: 'Batería 12V 9Ah Suzuki GN 125',
      category: 'electrical',
      stock: 22,
      price: 25600,
      minStock: 8,
      brand: 'Suzuki',
      code: 'SZ-GN125-BAT-004',
      image: 'https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 5,
      name: 'Espejo Retrovisor Kawasaki Ninja',
      category: 'body',
      stock: 5,
      price: 8900,
      minStock: 10,
      brand: 'Kawasaki',
      code: 'KW-NIN-ESP-005',
      image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 6,
      name: 'Chaqueta Motociclista Alpinestars',
      category: 'safety',
      stock: 12,
      price: 185000,
      minStock: 5,
      brand: 'Alpinestars',
      code: 'ALP-CHQ-SAF-006',
      image: 'https://images.pexels.com/photos/1619844/pexels-photo-1619844.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 7,
      name: 'Filtro de Aire Honda CG 150',
      category: 'engine',
      stock: 45,
      price: 3200,
      minStock: 15,
      brand: 'Honda',
      code: 'HN-CG150-FIL-007',
      image: 'https://images.pexels.com/photos/3612932/pexels-photo-3612932.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 8,
      name: 'Cadena de Transmisión Yamaha FZ 16',
      category: 'engine',
      stock: 28,
      price: 18900,
      minStock: 12,
      brand: 'Yamaha',
      code: 'YM-FZ16-CAD-008',
      image: 'https://images.pexels.com/photos/3612932/pexels-photo-3612932.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 9,
      name: 'Disco de Freno Delantero Suzuki GSX-R',
      category: 'brakes',
      stock: 18,
      price: 45600,
      minStock: 8,
      brand: 'Suzuki',
      code: 'SZ-GSXR-DIS-009',
      image: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 10,
      name: 'Guantes de Cuero Dainese',
      category: 'safety',
      stock: 25,
      price: 89000,
      minStock: 10,
      brand: 'Dainese',
      code: 'DAI-GUA-CUE-010',
      image: 'https://images.pexels.com/photos/1619844/pexels-photo-1619844.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 11,
      name: 'Bujía NGK Honda CB 600',
      category: 'electrical',
      stock: 67,
      price: 4500,
      minStock: 20,
      brand: 'NGK',
      code: 'NGK-CB600-BUJ-011',
      image: 'https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 12,
      name: 'Tanque de Combustible Yamaha MT-07',
      category: 'body',
      stock: 3,
      price: 125000,
      minStock: 5,
      brand: 'Yamaha',
      code: 'YM-MT07-TAN-012',
      image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 13,
      name: 'Aceite Motor Castrol 20W-50',
      category: 'engine',
      stock: 89,
      price: 8900,
      minStock: 25,
      brand: 'Castrol',
      code: 'CAS-ACE-20W50-013',
      image: 'https://images.pexels.com/photos/3612932/pexels-photo-3612932.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 14,
      name: 'Botas Motociclista TCX',
      category: 'safety',
      stock: 16,
      price: 156000,
      minStock: 8,
      brand: 'TCX',
      code: 'TCX-BOT-MOT-014',
      image: 'https://images.pexels.com/photos/1619844/pexels-photo-1619844.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 15,
      name: 'Regulador de Voltaje Kawasaki Z400',
      category: 'electrical',
      stock: 12,
      price: 34500,
      minStock: 6,
      brand: 'Kawasaki',
      code: 'KW-Z400-REG-015',
      image: 'https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 16,
      name: 'Amortiguador Trasero Honda CBR 250R',
      category: 'body',
      stock: 9,
      price: 78900,
      minStock: 5,
      brand: 'Honda',
      code: 'HN-CBR250-AMO-016',
      image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 17,
      name: 'Kit de Arrastre Yamaha R3',
      category: 'engine',
      stock: 14,
      price: 95600,
      minStock: 8,
      brand: 'Yamaha',
      code: 'YM-R3-KIT-ARR-017',
      image: 'https://images.pexels.com/photos/3612932/pexels-photo-3612932.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 18,
      name: 'Casco Modular HJC i90',
      category: 'safety',
      stock: 7,
      price: 289000,
      minStock: 4,
      brand: 'HJC',
      code: 'HJC-I90-MOD-018',
      image: 'https://images.pexels.com/photos/1619844/pexels-photo-1619844.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 19,
      name: 'Pastillas de Freno Suzuki V-Strom',
      category: 'brakes',
      stock: 38,
      price: 16800,
      minStock: 15,
      brand: 'Suzuki',
      code: 'SZ-VSTROM-PAD-019',
      image: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 20,
      name: 'Faro LED Kawasaki Versys',
      category: 'electrical',
      stock: 11,
      price: 67800,
      minStock: 6,
      brand: 'Kawasaki',
      code: 'KW-VER-FAR-LED-020',
      image: 'https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 21,
      name: 'Escape Akrapovic Honda CBR 1000RR',
      category: 'body',
      stock: 4,
      price: 450000,
      minStock: 3,
      brand: 'Akrapovic',
      code: 'AKR-CBR1000-ESC-021',
      image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 22,
      name: 'Pistón y Anillos Yamaha YZ 250F',
      category: 'engine',
      stock: 8,
      price: 125000,
      minStock: 5,
      brand: 'Yamaha',
      code: 'YM-YZ250F-PIS-022',
      image: 'https://images.pexels.com/photos/3612932/pexels-photo-3612932.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 23,
      name: 'Pantalón Motocross Fox Racing',
      category: 'safety',
      stock: 19,
      price: 78000,
      minStock: 10,
      brand: 'Fox Racing',
      code: 'FOX-PAN-MOT-023',
      image: 'https://images.pexels.com/photos/1619844/pexels-photo-1619844.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 24,
      name: 'Bobina de Encendido Suzuki GSX-S',
      category: 'electrical',
      stock: 15,
      price: 28900,
      minStock: 8,
      brand: 'Suzuki',
      code: 'SZ-GSXS-BOB-024',
      image: 'https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 25,
      name: 'Manillar Renthal Honda CRF 450',
      category: 'body',
      stock: 13,
      price: 45600,
      minStock: 7,
      brand: 'Renthal',
      code: 'REN-CRF450-MAN-025',
      image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 26,
      name: 'Filtro de Combustible Kawasaki Ninja 650',
      category: 'engine',
      stock: 34,
      price: 7800,
      minStock: 15,
      brand: 'Kawasaki',
      code: 'KW-NIN650-FIL-026',
      image: 'https://images.pexels.com/photos/3612932/pexels-photo-3612932.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 27,
      name: 'Rodilleras Protección Alpinestars',
      category: 'safety',
      stock: 22,
      price: 45000,
      minStock: 12,
      brand: 'Alpinestars',
      code: 'ALP-ROD-PRO-027',
      image: 'https://images.pexels.com/photos/1619844/pexels-photo-1619844.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 28,
      name: 'Bomba de Freno Yamaha MT-09',
      category: 'brakes',
      stock: 6,
      price: 89000,
      minStock: 4,
      brand: 'Yamaha',
      code: 'YM-MT09-BOM-028',
      image: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 29,
      name: 'Alternador Honda VFR 800',
      category: 'electrical',
      stock: 5,
      price: 156000,
      minStock: 3,
      brand: 'Honda',
      code: 'HN-VFR800-ALT-029',
      image: 'https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 30,
      name: 'Asiento Gel Comfort Suzuki DL 650',
      category: 'body',
      stock: 8,
      price: 67800,
      minStock: 5,
      brand: 'Suzuki',
      code: 'SZ-DL650-ASI-030',
      image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 31,
      name: 'Carburador Mikuni Kawasaki KLX 250',
      category: 'engine',
      stock: 7,
      price: 78900,
      minStock: 4,
      brand: 'Mikuni',
      code: 'MIK-KLX250-CAR-031',
      image: 'https://images.pexels.com/photos/3612932/pexels-photo-3612932.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 32,
      name: 'Intercomunicador Sena 20S',
      category: 'safety',
      stock: 12,
      price: 234000,
      minStock: 6,
      brand: 'Sena',
      code: 'SEN-20S-INT-032',
      image: 'https://images.pexels.com/photos/1619844/pexels-photo-1619844.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 33,
      name: 'Mangueras de Freno Honda CBF 600',
      category: 'brakes',
      stock: 26,
      price: 23400,
      minStock: 12,
      brand: 'Honda',
      code: 'HN-CBF600-MAN-033',
      image: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 34,
      name: 'CDI Yamaha XTZ 125',
      category: 'electrical',
      stock: 18,
      price: 34500,
      minStock: 10,
      brand: 'Yamaha',
      code: 'YM-XTZ125-CDI-034',
      image: 'https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 35,
      name: 'Guardabarros Delantero Suzuki RMZ 450',
      category: 'body',
      stock: 14,
      price: 12800,
      minStock: 8,
      brand: 'Suzuki',
      code: 'SZ-RMZ450-GUA-035',
      image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 36,
      name: 'Junta de Culata Kawasaki ER-6N',
      category: 'engine',
      stock: 9,
      price: 15600,
      minStock: 6,
      brand: 'Kawasaki',
      code: 'KW-ER6N-JUN-036',
      image: 'https://images.pexels.com/photos/3612932/pexels-photo-3612932.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 37,
      name: 'Chaleco Airbag Dainese D-Air',
      category: 'safety',
      stock: 3,
      price: 890000,
      minStock: 2,
      brand: 'Dainese',
      code: 'DAI-CHA-AIR-037',
      image: 'https://images.pexels.com/photos/1619844/pexels-photo-1619844.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 38,
      name: 'Cilindro Maestro Freno Honda NC 750X',
      category: 'brakes',
      stock: 11,
      price: 67800,
      minStock: 6,
      brand: 'Honda',
      code: 'HN-NC750X-CIL-038',
      image: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 39,
      name: 'Motor de Arranque Yamaha Tenere 700',
      category: 'electrical',
      stock: 4,
      price: 145000,
      minStock: 3,
      brand: 'Yamaha',
      code: 'YM-TEN700-MOT-039',
      image: 'https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 40,
      name: 'Parabrisas Touring Suzuki V-Strom 1050',
      category: 'body',
      stock: 6,
      price: 45600,
      minStock: 4,
      brand: 'Suzuki',
      code: 'SZ-VSTROM1050-PAR-040',
      image: 'https://images.pexels.com/photos/1416169/pexels-photo-1416169.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ]);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  const categories = [
    { id: 'all', name: 'Todos los productos' },
    { id: 'engine', name: 'Motor' },
    { id: 'brakes', name: 'Frenos' },
    { id: 'electrical', name: 'Sistema Eléctrico' },
    { id: 'body', name: 'Carrocería' },
    { id: 'safety', name: 'Indumentaria' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalProducts = products.length;
  const lowStockProducts = products.filter(p => p.stock <= p.minStock).length;
  const totalValue = products.reduce((sum, p) => sum + (p.stock * p.price), 0);

  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowModal(true);
  };

  const handleEditProduct = (product: any) => {
    setEditingProduct(product);
    setShowModal(true);
  };

  const handleDeleteProduct = (productId: number) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      setProducts(products.filter(p => p.id !== productId));
    }
  };

  const handleSaveProduct = (productData: any) => {
    if (editingProduct) {
      // Editar producto existente
      setProducts(products.map(p => 
        p.id === editingProduct.id ? { ...productData, id: editingProduct.id } : p
      ));
    } else {
      // Agregar nuevo producto
      const newId = Math.max(...products.map(p => p.id)) + 1;
      setProducts([...products, { ...productData, id: newId }]);
    }
    setShowModal(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Productos</p>
              <p className="text-3xl font-bold text-gray-900">{totalProducts}</p>
            </div>
            <Package className="h-10 w-10 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Stock Bajo</p>
              <p className="text-3xl font-bold text-red-600">{lowStockProducts}</p>
            </div>
            <div className="h-10 w-10 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-red-600 font-bold">!</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Valor Total</p>
              <p className="text-3xl font-bold text-green-600">
                ${totalValue.toLocaleString('es-AR')}
              </p>
            </div>
            <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-bold">$</span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent w-full sm:w-80"
              />
            </div>
            
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          
          <button 
            onClick={handleAddProduct}
            className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors duration-200"
          >
            <Plus className="h-4 w-4" />
            <span>Agregar Producto</span>
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onEdit={handleEditProduct}
            onDelete={handleDeleteProduct}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No se encontraron productos</p>
          <p className="text-gray-400">Intenta con otros términos de búsqueda</p>
        </div>
      )}

      {/* Modal para agregar/editar productos */}
      {showModal && (
        <ProductModal
          product={editingProduct}
          categories={categories.filter(c => c.id !== 'all')}
          onSave={handleSaveProduct}
          onClose={() => {
            setShowModal(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default Inventory;