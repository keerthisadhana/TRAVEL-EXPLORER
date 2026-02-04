import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Destinations from './components/Destinations';
import Booking from './components/Booking';
import Feedback from './components/Feedback';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'destinations':
        return <Destinations />;
      case 'booking':
        return <Booking />;
      case 'feedback':
        return <Feedback />;
      default:
        return <Home />;
    }
  };

  const appStyle = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh'
  };

  const mainStyle = {
    flex: '1'
  };

  return (
    <div style={appStyle}>
      <Header setCurrentPage={setCurrentPage} />
      <main style={mainStyle}>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;