import React, { createContext, useState, ReactNode } from 'react';
import { MenuItem } from '../MenuItem';

// ----------------- CONTEXT TYPES -----------------
export interface MenuContextType {
  menuItems: MenuItem[];
  addItem: (item: Omit<MenuItem, 'id'>) => void;
  removeItem: (id: number) => void;
}

// ----------------- CREATE CONTEXT -----------------
export const MenuContext = createContext<MenuContextType>({
  menuItems: [],
  addItem: () => {},
  removeItem: () => {},
});

// ----------------- PROVIDER COMPONENT -----------------
interface MenuProviderProps {
  children: ReactNode;
}

export const MenuProvider: React.FC<MenuProviderProps> = ({ children }) => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    { id: 1, name: 'Bruschetta', description: 'Grilled bread with tomato & basil', price: 45, course: 'starter' },
    { id: 2, name: 'Garlic Prawns', description: 'Prawns cooked in garlic butter', price: 65, course: 'starter' },
    { id: 3, name: 'Grilled Chicken', description: 'Juicy chicken with herbs', price: 95, course: 'main' },
    { id: 4, name: 'Beef Steak', description: 'Sirloin steak with vegetables', price: 120, course: 'main' },
    { id: 5, name: 'Vegetable Pasta', description: 'Penne pasta with seasonal vegetables', price: 85, course: 'main' },
    { id: 6, name: 'Chocolate Cake', description: 'Rich dark chocolate dessert', price: 60, course: 'dessert' },
    { id: 7, name: 'Cheesecake', description: 'Creamy New York style cheesecake', price: 70, course: 'dessert' },
    { id: 8, name: 'Ice Cream Sundae', description: 'Vanilla ice cream with chocolate sauce', price: 50, course: 'dessert' },
    { id: 9, name: 'Coca Cola', description: 'Chilled soft drink', price: 25, course: 'drink' },
    { id: 10, name: 'Orange Juice', description: 'Freshly squeezed', price: 30, course: 'drink' },
    { id: 11, name: 'Coffee', description: 'Hot brewed coffee', price: 20, course: 'drink' },
    { id: 12, name: 'Green Tea', description: 'Herbal green tea', price: 22, course: 'drink' },
  ]);

  // ----------------- ADD ITEM -----------------
  const addItem = (item: Omit<MenuItem, 'id'>) => {
    const id = Date.now(); // simple unique ID
    setMenuItems(prev => [...prev, { id, ...item }]);
  };

  // ----------------- REMOVE ITEM -----------------
  const removeItem = (id: number) => {
    setMenuItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <MenuContext.Provider value={{ menuItems, addItem, removeItem }}>
      {children}
    </MenuContext.Provider>
  );
};
