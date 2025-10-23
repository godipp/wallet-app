const GRADIENT_COLORS = [
  'bg-gradient-to-br from-red-400 to-red-600',
  'bg-gradient-to-br from-blue-400 to-blue-600', 
  'bg-gradient-to-br from-green-400 to-green-600',
  'bg-gradient-to-br from-yellow-400 to-yellow-600',
  'bg-gradient-to-br from-purple-400 to-purple-600',
  'bg-gradient-to-br from-pink-400 to-pink-600',
  'bg-gradient-to-br from-indigo-400 to-indigo-600',
  'bg-gradient-to-br from-teal-400 to-teal-600',
  'bg-gradient-to-br from-orange-400 to-orange-600',
  'bg-gradient-to-br from-gray-400 to-gray-600'
] as const;

export const getRandomBgColor = (id: string): string => {
  const index = parseInt(id) % GRADIENT_COLORS.length;
  return GRADIENT_COLORS[index];
};

export const getIconBgColor = (iconName: string): string => {
  // Map specific icons to consistent colors
  const iconColorMap: Record<string, string> = {
    'shopping-cart': 'bg-gradient-to-br from-blue-400 to-blue-600',
    'credit-card': 'bg-gradient-to-br from-green-400 to-green-600',
    'store': 'bg-gradient-to-br from-red-400 to-red-600',
    'coffee': 'bg-gradient-to-br from-yellow-400 to-yellow-600',
    'bank': 'bg-gradient-to-br from-purple-400 to-purple-600',
    'tv': 'bg-gradient-to-br from-red-400 to-red-600',
    'shopping-bag': 'bg-gradient-to-br from-indigo-400 to-indigo-600',
    'gas-pump': 'bg-gradient-to-br from-orange-400 to-orange-600',
    'laptop': 'bg-gradient-to-br from-blue-400 to-blue-600',
    'utensils': 'bg-gradient-to-br from-pink-400 to-pink-600',
    'car': 'bg-gradient-to-br from-gray-400 to-gray-600',
    'leaf': 'bg-gradient-to-br from-green-400 to-green-600',
    'gift': 'bg-gradient-to-br from-purple-400 to-purple-600'
  };
  
  return iconColorMap[iconName] || getRandomBgColor(iconName);
};
