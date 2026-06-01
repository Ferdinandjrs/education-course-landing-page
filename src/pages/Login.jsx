import React from 'react';

const Login = ({ setView }) => {
  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: '#fffaf0' }}>
      <div className="card p-4 shadow-sm border-0 bg-white rounded-3" style={{ maxWidth: '450px', width: '100%' }}>
        <div className="text-center mb-4">
          <h3 className="fw-bold">Masuk ke Akun</h3>
          <p className="text-muted small">Yuk, lanjutin belajarmu di videobelajar.</p>
        </div>
        
        <form onSubmit={(e) => { e.preventDefault(); setView('beranda'); }}>
          <div className="mb-3">
            <label className="form-label small fw-medium">E-Mail <span className="text-danger">*</span></label>
            <input type="email" className="form-control" style={{ height: '45px' }} required />
          </div>
          
          <div className="mb-2">
            <label className="form-label small fw-medium">Kata Sandi <span className="text-danger">*</span></label>
            <input type="password" className="form-control" style={{ height: '45px' }} required />
          </div>
          
          <div className="text-end mb-4">
            <a href="#" className="text-decoration-none small text-muted">Lupa Password?</a>
          </div>
          
          <button type="submit" className="btn btn-success w-100 mb-2 fw-medium" style={{ height: '45px', backgroundColor: '#3ecf4c', border: 'none' }}>Masuk</button>
          <button type="button" className="btn btn-light w-100 mb-3 fw-medium text-success" style={{ height: '45px', backgroundColor: '#e8f9ec', border: 'none' }} onClick={() => setView('register')}>Daftar</button>
          
          <div className="text-center text-muted small mb-3">atau</div>
          
          <button type="button" className="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-center bg-white" style={{ height: '45px' }}>
            <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" width="18" className="me-2" alt="Google" />
            Masuk dengan Google
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;