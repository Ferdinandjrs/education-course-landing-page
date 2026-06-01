import React, { useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Beranda from './pages/Beranda';

function App() {
  const [view, setView] = useState('login');

  return (
    <div>
      {view === 'login' && <Login setView={setView} />}
      {view === 'register' && <Register setView={setView} />}
      {view === 'beranda' && <Beranda setView={setView} />}
    </div>
  );
}

export default App;