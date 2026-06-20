import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import List from './pages/List';
import Detail from './pages/Detail';
import Bag from './pages/Bag';
import './App.css';

// Main content dispatcher listening to AppContext routing
const AppContent = () => {
  const { activePage } = useApp();

  const renderActivePage = () => {
    switch (activePage) {
      case 'home':
        return <Home />;
      case 'list':
        return <List />;
      case 'detail':
        return <Detail />;
      case 'bag':
        return <Bag />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="site-wrapper">
      {/* Semantic Top Navigation */}
      <Header />
      
      {/* Dynamic Content Main Body */}
      <main className="site-main-content">
        {renderActivePage()}
      </main>

      {/* Semantic Footer */}
      <Footer />

      {/* Authentication Form Dialog Overlay */}
      <AuthModal />
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
