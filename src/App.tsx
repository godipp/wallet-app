import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ErrorBoundary } from "./components/ui/ErrorBoundary";
import { LoadingSpinner } from "./components/ui/LoadingSpinner";

// Lazy load pages for better performance
const HomePage = React.lazy(() => import("./pages/HomePage"));
const TransactionDetailPage = React.lazy(
  () => import("./pages/TransactionDetailPage"),
);

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <Router>
        <div className="App">
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/transaction/:id"
                element={<TransactionDetailPage />}
              />
            </Routes>
          </Suspense>
        </div>
      </Router>
    </ErrorBoundary>
  );
};

export default App;
