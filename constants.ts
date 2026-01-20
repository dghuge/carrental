
import { Car } from './types';

/**
 * Note: Please ensure you have an 'images' folder in your project root
 * containing the following exact filenames:
 * swift.jpg, scross.jpg, ciaz.jpg, ertiga.jpg
 */
export const CARS: Car[] = [
  {
    id: 'swift-001',
    name: 'Swift',
    type: 'Hatchback',
    fuel: 'Diesel',
    price12hr: 1500,
    price24hr: 2500,
    image: 'images/swift.jpg',
    seats: 5,
    description: 'Perfect for city drives and fuel efficiency.'
  },
  {
    id: 'scross-001',
    name: 'S-CROSS',
    type: 'Crossover',
    fuel: 'Diesel',
    price12hr: 2000,
    price24hr: 3500,
    image: 'images/scross.jpg',
    seats: 5,
    description: 'Premium comfort and rugged looks for long journeys.'
  },
  {
    id: 'ciaz-001',
    name: 'Ciaz',
    type: 'Sedan',
    fuel: 'Diesel',
    price12hr: 2200,
    price24hr: 3800,
    image: 'images/ciaz.jpg',
    seats: 5,
    description: 'Elegance meets performance in this spacious sedan.'
  },
  {
    id: 'ertiga-001',
    name: 'Ertiga',
    type: 'MPV',
    fuel: 'Diesel',
    price12hr: 2500,
    price24hr: 4500,
    image: 'images/ertiga.jpg',
    seats: 7,
    description: 'The ultimate family car with ample space for everyone.'
  }
];

export const CONTACT_NUMBERS = ['9766270436', '7066772724'];
