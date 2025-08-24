import React from 'react';
import './App.css';
import { ACTION, ORIGINAL, UPCOMING } from './url';
import Banner from './component/Banner/Banner';
import NavBar from './component/NavBar/NavBar';
import RowPost from './component/RowPost/RowPost';

function App() {
  return (
    <div>
      <NavBar />
      <Banner />
      <RowPost url={ORIGINAL} title='Netflix Original' />
      <RowPost url={ACTION} title='Action' isSmall />
      <RowPost url={UPCOMING} title='Upcoming' isSmall />
    </div>
  );
}

export default App;
