import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../types';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link 
      to={`/catalog?category=${category.id}`}
      className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-lg transition-all duration-300"
    >
      <div className="aspect-w-16 aspect-h-9">
        <img
          src={`https://images.pexels.com/photos/1910472/pexels-photo-1910472.jpeg?auto=compress&cs=tinysrgb&w=800`}
          alt={category.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <div className="absolute bottom-6 left-6 right-6">
        <h3 className="text-xl font-semibold text-white mb-2">{category.name}</h3>
        <p className="text-white/80 text-sm">Посмотреть все товары</p>
      </div>
    </Link>
  );
};

export default CategoryCard;