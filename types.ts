
export interface Car {
  id: string;
  name: string;
  type: string;
  fuel: 'Diesel' | 'Petrol';
  price12hr: number;
  price24hr: number;
  image: string;
  seats: number;
  description: string;
}

export interface BookingDetails {
  carId: string;
  duration: '12hr' | '24hr';
  date: string;
  customerName: string;
  customerPhone: string;
}
