# Wallet App

A modern React.js + TypeScript wallet application with mobile-first responsive design.

## Features

- **Card Balance Display**: Shows card limit, current balance, and available amount with visual progress bar
- **Payment Status**: Displays payment due status with green checkmark
- **Daily Points System**: Calculates and displays points based on current season and day
- **Transaction History**: Lists recent transactions with detailed information
- **Transaction Details**: Full-screen detail view for individual transactions
- **Mobile-First Design**: Optimized for mobile devices with responsive layout

## Technical Stack

- **Framework**: React.js 18.2.0 with TypeScript
- **Styling**: Tailwind CSS 3.3.0
- **Icons**: FontAwesome 6.4.0
- **Routing**: React Router DOM 6.8.0
- **Build Tool**: Create React App

## Project Structure

```
wallet-app/
├── public/
│   ├── data/
│   │   └── transactions.json    # Test data
│   ├── images/
│   │   ├── icons/               # Transaction category icons
│   │   └── avatars/             # User avatars
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── features/            # Feature-specific components
│   │   │   ├── TransactionCard.tsx
│   │   │   ├── TransactionsList.tsx
│   │   │   └── TransactionDetail.tsx
│   │   ├── layout/              # Layout components
│   │   │   ├── CardBalance.tsx
│   │   │   ├── NoPaymentDue.tsx
│   │   │   └── DailyPoints.tsx
│   │   └── ui/                  # Reusable UI components
│   │       ├── TransactionItem.tsx
│   │       ├── LoadingSpinner.tsx
│   │       ├── ErrorBoundary.tsx
│   │       └── UserAvatar.tsx
│   ├── pages/                   # Page components
│   │   ├── HomePage.tsx
│   │   └── TransactionDetailPage.tsx
│   ├── hooks/                   # Custom React hooks
│   │   ├── useWalletData.ts
│   │   └── useTransactions.ts
│   ├── services/                # API services
│   │   └── api.ts
│   ├── config/                  # Configuration files
│   │   ├── constants.ts
│   │   ├── icons.ts
│   │   └── colors.ts
│   ├── utils/                   # Utility functions
│   │   ├── pointsCalculator.ts
│   │   ├── transactionUtils.ts
│   │   └── colorUtils.ts
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── App.tsx                  # Main app component
│   ├── index.css                # Global styles
│   └── index.tsx                # App entry point
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── README.md
```

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd wallet-app
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Key Features Implementation

### Points Calculation System
- **Season Detection**: Automatically determines current season (Spring, Summer, Fall, Winter)
- **Day Calculation**: Calculates current day within the season
- **Points Formula**: 
  - Day 1: 2 points
  - Day 2: 3 points
  - Day 3+: 100% of day-2 + 60% of day-1

### Date Formatting
- **Recent Transactions**: Shows day names (Monday, Tuesday, etc.) for last 7 days
- **Older Transactions**: Shows full date format (Jan 15, 2024)

### Transaction Types
- **Payment**: Shows amount with "+" prefix (green)
- **Credit**: Shows amount with "-" prefix (red)

### Mobile Design
- **Responsive Layout**: Optimized for mobile viewports
- **Touch-Friendly**: Proper touch targets and interactions
- **Card-Based UI**: Clean, modern card design
- **Gradient Backgrounds**: Beautiful visual elements

## Data Structure

The app uses JSON data stored in `public/data/transactions.json`:

```json
{
  "cardLimit": 1500,
  "cardBalance": 847.50,
  "transactions": [
    {
      "id": "1",
      "type": "Credit",
      "amount": 45.67,
      "name": "IKEA",
      "description": "Furniture purchase",
      "date": "2024-01-15T10:30:00Z",
      "pending": true,
      "authorizedUser": "John Doe",
      "icon": "shopping-cart"
    }
  ]
}
```

## Navigation

- **Home Screen**: Displays all wallet information and recent transactions
- **Transaction Detail**: Tap any transaction to view full details
- **Back Navigation**: Use back button to return to home screen

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Development Notes

- Uses TypeScript for type safety
- Implements proper error handling
- Follows React best practices
- Mobile-first responsive design
- Accessible UI components
- Clean, maintainable code structure

## Recent Improvements

- **Refactored Architecture**: Organized components into logical directories (features, layout, ui)
- **Custom Hooks**: Created `useWalletData` and `useTransactions` for data management
- **API Service Layer**: Centralized data fetching with error handling
- **Performance Optimization**: Implemented React.memo, useMemo, useCallback, and lazy loading
- **Type Safety**: Comprehensive TypeScript interfaces for all data structures
- **Error Boundaries**: Added error handling for better user experience
- **Code Reusability**: Created reusable components like `TransactionItem` and `LoadingSpinner`
- **Configuration Management**: Centralized icons, colors, and constants
- **Utility Functions**: Modular utility functions for common operations

## License

This project is for demonstration purposes.
