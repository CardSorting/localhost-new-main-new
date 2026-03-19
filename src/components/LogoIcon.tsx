import React from 'react';
import { Globe, Utensils, Leaf, Dumbbell, Car, Coffee, Dog, Flower2, Scissors } from 'lucide-react';

export const LogoIcon = ({ name }: { name: string }) => {
  switch (name) {
    case 'Utensils': return <Utensils size={24} />;
    case 'Leaf': return <Leaf size={24} />;
    case 'Dumbbell': return <Dumbbell size={24} />;
    case 'Car': return <Car size={24} />;
    case 'Coffee': return <Coffee size={24} />;
    case 'Dog': return <Dog size={24} />;
    case 'Flower2': return <Flower2 size={24} />;
    case 'Scissors': return <Scissors size={24} />;
    default: return <Globe size={24} />;
  }
};
