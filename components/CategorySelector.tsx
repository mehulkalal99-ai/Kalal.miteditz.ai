import React from 'react';
import { Category, UserProfile } from '../types';
import { CATEGORIES } from '../constants';

interface CategorySelectorProps {
  onSelect: (category: Category) => void;
  selectedCategory: Category;
  user: UserProfile | null;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ onSelect, selectedCategory, user }) => {
  const availableCategories = CATEGORIES.filter(cat => {
    // Hide profile button if not logged in
    if (cat.isProfile && !user) return false;
    return true;
  });

  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 animate-slide-up">
      {availableCategories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.id)}
          className={`px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg
            ${selectedCategory === category.id 
              ? 'bg-brand-primary text-white shadow-lg' 
              : 'bg-brand-surface text-brand-secondary hover:bg-brand-secondary/30 hover:text-brand-text'
            }`
          }
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};

export default CategorySelector;
