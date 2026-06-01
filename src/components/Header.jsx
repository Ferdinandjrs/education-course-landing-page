import React from 'react';

const Header = ({ setView }) => {
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm px-3">
        <div className="container">
          <span 
            className="navbar-brand fw-bold text-warning fs-4" 
            style={{ cursor: 'pointer' }} 
            onClick={() => setView('login')}
          >
            videobelajar
          </span>
          <div className="d-flex align-items-center">
            <span className="me-3 d-none d-md-inline small fw-medium">Kategori</span>
            <img 
              src="https://ui-avatars.com/api/?name=Jenna+Ortega&background=ffcc00" 
              className="rounded-circle" 
              width="35" 
              alt="Profile" 
            />
          </div>
        </div>
      </nav>

      <div className="container">
        <div 
          className="my-4 p-5 text-white rounded-3 text-center" 
          style={{ 
            background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2070")',
            backgroundSize: 'cover', 
            backgroundPosition: 'center'
          }}
        >
          <div className="col-lg-8 mx-auto py-3">
            <h1 className="fw-bold mb-3 fs-2 fs-md-1">
              Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!
            </h1>
            <p className="lead small mb-4">
              Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi. Tidak hanya itu, Anda juga dapat berpartisipasi dalam latihan interaktif yang akan meningkatkan pemahaman Anda.
            </p>
            <button 
              className="btn btn-success fw-bold px-4 py-2" 
              style={{ backgroundColor: '#3ecf4c', border: 'none' }}
            >
              Temukan Video Course untuk Dipelajari!
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;