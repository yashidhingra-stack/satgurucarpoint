import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Car } from '../types';
import { Plus, Trash2, X } from 'lucide-react';
import { initialCars } from '../data';

export default function Inventory() {
  const [cars, setCars] = useState<Car[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newImage, setNewImage] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('satguru_cars');
    if (saved) {
      setCars(JSON.parse(saved));
    } else {
      setCars(initialCars);
      localStorage.setItem('satguru_cars', JSON.stringify(initialCars));
    }
  }, []);

  const saveCars = (newCars: Car[]) => {
    setCars(newCars);
    localStorage.setItem('satguru_cars', JSON.stringify(newCars));
  };

  const handleDelete = (id: string) => {
    saveCars(cars.filter(c => c.id !== id));
  };

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newCar: Car = {
      id: Date.now().toString(),
      make: formData.get('make') as string,
      model: formData.get('model') as string,
      year: parseInt(formData.get('year') as string),
      price: parseInt(formData.get('price') as string),
      mileage: parseInt(formData.get('mileage') as string),
      fuelType: formData.get('fuelType') as string,
      transmission: formData.get('transmission') as string,
      imageUrl: newImage || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    };
    saveCars([newCar, ...cars]);
    setIsAddModalOpen(false);
    setNewImage(null);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <section id="inventory" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="dense-section border border-slate-200">
        <div className="flex justify-between items-center mb-4">
          <div className="card-title mb-0">Featured Inventory</div>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="bg-orange-500 text-white px-3 py-1.5 rounded text-[11px] font-bold hover:bg-orange-600 transition-colors flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add Car
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cars.map((car, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              key={car.id} 
              className="bg-white border border-slate-200 rounded overflow-hidden group relative hover:shadow-md transition-shadow flex flex-col"
            >
              <button 
                onClick={() => handleDelete(car.id)}
                className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-red-600"
                title="Delete Car"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden relative">
                <img src={car.imageUrl} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              
              <div className="p-3 flex-1 flex flex-col">
                <div className="text-[12px] text-slate-500 font-semibold mb-1">{car.year}</div>
                <h3 className="text-[14px] font-bold text-slate-900 leading-tight mb-2 truncate">
                  {car.make} {car.model}
                </h3>
                
                <div className="text-[16px] font-extrabold text-slate-900 mb-3">
                  {formatPrice(car.price)}
                </div>
                
                <div className="mt-auto flex flex-wrap gap-1.5">
                  <span className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-1 rounded border border-slate-200">
                    {car.mileage.toLocaleString('en-IN')} km
                  </span>
                  <span className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-1 rounded border border-slate-200">
                    {car.fuelType}
                  </span>
                  <span className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-1 rounded border border-slate-200">
                    {car.transmission}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
          {cars.length === 0 && (
             <div className="col-span-full py-10 text-center text-slate-500 text-[12px]">
               No cars in inventory. Add one!
             </div>
          )}
        </div>
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-slate-900 text-[14px]">Add New Car</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-500 hover:text-slate-900">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form id="add-car-form" onSubmit={handleAdd} className="flex flex-col h-full">
              <div className="p-4 overflow-y-auto space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Make</label>
                    <input required name="make" type="text" placeholder="e.g. Maruti Suzuki" className="w-full border border-slate-300 rounded px-3 py-2 text-[12px] focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Model</label>
                    <input required name="model" type="text" placeholder="e.g. Swift VXI" className="w-full border border-slate-300 rounded px-3 py-2 text-[12px] focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Year</label>
                    <input required name="year" type="number" min="1990" max="2025" placeholder="e.g. 2021" className="w-full border border-slate-300 rounded px-3 py-2 text-[12px] focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Price (₹)</label>
                    <input required name="price" type="number" placeholder="e.g. 550000" className="w-full border border-slate-300 rounded px-3 py-2 text-[12px] focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Mileage (km)</label>
                    <input required name="mileage" type="number" placeholder="e.g. 45000" className="w-full border border-slate-300 rounded px-3 py-2 text-[12px] focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Fuel Type</label>
                    <select required name="fuelType" className="w-full border border-slate-300 rounded px-3 py-2 text-[12px] focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 bg-white">
                      <option value="Petrol">Petrol</option>
                      <option value="Diesel">Diesel</option>
                      <option value="CNG">CNG</option>
                      <option value="Electric">Electric</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Transmission</label>
                    <select required name="transmission" className="w-full border border-slate-300 rounded px-3 py-2 text-[12px] focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 bg-white">
                      <option value="Manual">Manual</option>
                      <option value="Automatic">Automatic</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Upload Photo</label>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full border border-slate-300 rounded px-3 py-1.5 text-[12px] focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 bg-white" />
                  </div>
                </div>
              </div>
              
              <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end gap-2">
                <button onClick={() => setIsAddModalOpen(false)} type="button" className="px-4 py-2 text-[12px] font-bold text-slate-600 hover:text-slate-900 transition-colors">
                  Cancel
                </button>
                <button type="submit" className="bg-orange-500 text-white px-4 py-2 rounded text-[12px] font-bold hover:bg-orange-600 transition-colors">
                  Save Car
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
