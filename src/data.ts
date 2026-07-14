import { Car } from './types';

export const initialCars: Car[] = [
  {
    id: '1',
    make: 'Maruti Suzuki',
    model: 'Swift VXI',
    year: 2019,
    price: 550000,
    mileage: 45000,
    fuelType: 'Petrol',
    transmission: 'Manual',
    imageUrl: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    make: 'Hyundai',
    model: 'Creta SX',
    year: 2021,
    price: 1250000,
    mileage: 32000,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    imageUrl: 'https://images.unsplash.com/photo-1633504580796-03ac1568297b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    make: 'Honda',
    model: 'City ZX',
    year: 2020,
    price: 980000,
    mileage: 51000,
    fuelType: 'Petrol',
    transmission: 'Manual',
    imageUrl: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80'
  }
];
