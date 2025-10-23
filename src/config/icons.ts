import { 
  faShoppingCart, 
  faCreditCard, 
  faStore, 
  faCoffee, 
  faShoppingBag, 
  faGasPump, 
  faLeaf, 
  faTv, 
  faLaptop, 
  faCar, 
  faUtensils, 
  faBank,
  faChevronRight,
  faChevronLeft,
  faArrowLeft,
  faCheck,
  faGift
} from '@fortawesome/free-solid-svg-icons';

export const ICON_MAP = {
  'shopping-cart': faShoppingCart,
  'credit-card': faCreditCard,
  'store': faStore,
  'coffee': faCoffee,
  'shopping-bag': faShoppingBag,
  'gas-pump': faGasPump,
  'leaf': faLeaf,
  'tv': faTv,
  'laptop': faLaptop,
  'car': faCar,
  'utensils': faUtensils,
  'bank': faBank,
  'chevron-right': faChevronRight,
  'chevron-left': faChevronLeft,
  'arrow-left': faArrowLeft,
  'check': faCheck,
  'gift': faGift
} as const;

export const getIcon = (iconName: string) => {
  return ICON_MAP[iconName as keyof typeof ICON_MAP] || faShoppingCart;
};

export type IconName = keyof typeof ICON_MAP;
