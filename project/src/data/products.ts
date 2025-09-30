import { Product, Category } from '../types';

export const categories: Category[] = [
  {
    id: 'ceiling',
    name: 'Потолочные',
    image: 'https://images.pexels.com/photos/1234567/pexels-photo-1234567.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'wall',
    name: 'Настенные',
    image: 'https://images.pexels.com/photos/2345678/pexels-photo-2345678.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'floor',
    name: 'Напольные',
    image: 'https://images.pexels.com/photos/3456789/pexels-photo-3456789.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'outdoor',
    name: 'Уличные',
    image: 'https://images.pexels.com/photos/4567890/pexels-photo-4567890.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Подвесной светильник Modern Gold',
    price: 15999,
    image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2724747/pexels-photo-2724747.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'ceiling',
    brand: 'LuxeLight',
    description: 'Элегантный подвесной светильник с золотистым покрытием. Идеально подходит для современных интерьеров.',
    specifications: {
      material: 'Металл, стекло',
      color: 'Золотистый',
      size: '30 x 40 см',
      power: '60W E27',
      warranty: '2 года'
    },
    inStock: true,
    isPopular: true
  },
  {
    id: 2,
    name: 'Настенный светильник Crystal Wave',
    price: 12500,
    image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1457841/pexels-photo-1457841.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'wall',
    brand: 'Crystal Design',
    description: 'Стильный настенный светильник с хрустальными элементами для создания уютной атмосферы.',
    specifications: {
      material: 'Хрусталь, металл',
      color: 'Прозрачный',
      size: '25 x 35 см',
      power: '40W E14',
      warranty: '3 года'
    },
    inStock: true,
    isPopular: true
  },
  {
    id: 3,
    name: 'Торшер Minimalist Black',
    price: 18900,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'floor',
    brand: 'Nordic Style',
    description: 'Минималистичный торшер в черном цвете с регулируемой высотой.',
    specifications: {
      material: 'Металл, ткань',
      color: 'Черный',
      size: '160 см высота',
      power: '100W E27',
      warranty: '2 года'
    },
    inStock: true,
    isPopular: true
  },
  {
    id: 4,
    name: 'Уличный фонарь Garden Pro',
    price: 22000,
    image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'outdoor',
    brand: 'OutdoorLight',
    description: 'Водонепроницаемый уличный фонарь с LED-технологией и датчиком движения.',
    specifications: {
      material: 'Алюминий, стекло',
      color: 'Черный',
      size: '120 см высота',
      power: '20W LED',
      warranty: '5 лет'
    },
    inStock: true,
    isPopular: true
  },
  {
    id: 5,
    name: 'Люстра Classic Gold',
    price: 35999,
    image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'ceiling',
    brand: 'Classique',
    description: 'Роскошная люстра в классическом стиле с золотистыми деталями.',
    specifications: {
      material: 'Бронза, хрусталь',
      color: 'Золотистый',
      size: '80 x 60 см',
      power: '8x40W E14',
      warranty: '3 года'
    },
    inStock: true,
    isPopular: false
  },
  {
    id: 6,
    name: 'Бра Modern Steel',
    price: 8900,
    image: 'https://images.pexels.com/photos/1539581/pexels-photo-1539581.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1539581/pexels-photo-1539581.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'wall',
    brand: 'Industrial',
    description: 'Современное настенное бра из нержавеющей стали.',
    specifications: {
      material: 'Нержавеющая сталь',
      color: 'Серебристый',
      size: '20 x 15 см',
      power: '25W G9',
      warranty: '2 года'
    },
    inStock: false,
    isPopular: false
  }
];