import React from 'react';
import Header from '../components/Header';
import CourseCard from '../components/CourseCard';
import Financial_Analyst from "../assets/Financial_Analyst.png"
import Financial_Analyst_1 from "../assets/Financial_Analyst_1.png"
import Financial_Analyst_2 from "../assets/Financial_Analyst_2.png"
import Financial_Analyst_3 from "../assets/Financial_Analyst_3.png"
import Financial_Analyst_4 from "../assets/Financial_Analyst_4.png"
import Financial_Analyst_5 from "../assets/Financial_Analyst_5.png"
import Financial_Analyst_6 from "../assets/Financial_Analyst_6.png"
import Financial_Analyst_7 from "../assets/Financial_Analyst_7.png"
import Avatar_1 from "../assets/Avatar_1.png"
import Avatar_2 from "../assets/Avatar_2.png"
import Avatar_3 from "../assets/Avatar_3.png"
import Avatar_4 from "../assets/Avatar_4.png"
import Avatar_5 from "../assets/Avatar_5.png"
import Avatar_6 from "../assets/Avatar_6.png"
import Avatar_7 from "../assets/Avatar_7.png"

import Footer from '../components/Footer';


const Beranda = ({ setView }) => {
  const coursesData = [
    {
      image: Financial_Analyst, 
      title: "Big 4 Auditor Financial Analyst",
      description: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...",
      instructorName: "Jenna Ortega",
      instructorRole: <>Senior Accountant di <b>Gojek</b></>,
      instructorAvatar: Avatar_1,
      rating: 4,
      reviews: 86,
      price: "Rp 300K"
    },
    {
      image: Financial_Analyst_1, 
      title: "Financial Accounting Reporting",
      description: "Pelajari dasar pelaporan keuangan dengan standar internasional terbaik...",
      instructorName: "Jenna Ortega",
      instructorRole: <>Senior Accountant di <b>Gojek</b></>,
      instructorAvatar: Avatar_2,
      rating: 4,
      reviews: 86,
      price: "Rp 300K"
    },
    {
      image: Financial_Analyst_2, 
      title: "Financial Accounting Reporting",
      description: "Pelajari dasar pelaporan keuangan dengan standar internasional terbaik...",
      instructorName: "Jenna Ortega",
      instructorRole: <>Senior Accountant di <b>Gojek</b></>,
      instructorAvatar: Avatar_3,
      rating: 4,
      reviews: 86,
      price: "Rp 300K"
    },
    {
      image: Financial_Analyst_3, 
      title: "Financial Accounting Reporting",
      description: "Pelajari dasar pelaporan keuangan dengan standar internasional terbaik...",
      instructorName: "Jenna Ortega",
      instructorRole: <>Senior Accountant di <b>Gojek</b></>,
      instructorAvatar: Avatar_4,
      rating: 4,
      reviews: 86,
      price: "Rp 300K"
    },
    {
      image: Financial_Analyst_4, 
      title: "Financial Accounting Reporting",
      description: "Pelajari dasar pelaporan keuangan dengan standar internasional terbaik...",
      instructorName: "Jenna Ortega",
      instructorRole: <>Senior Accountant di <b>Gojek</b></>,
      instructorAvatar: Avatar_5,
      rating: 4,
      reviews: 86,
      price: "Rp 300K"
    },
    {
      image: Financial_Analyst_5, 
      title: "Financial Accounting Reporting",
      description: "Pelajari dasar pelaporan keuangan dengan standar internasional terbaik...",
      instructorName: "Jenna Ortega",
      instructorRole: <>Senior Accountant di <b>Gojek</b></>,
      instructorAvatar: Avatar_6,
      rating: 4,
      reviews: 86,
      price: "Rp 300K"
    },
    {
      image: Financial_Analyst_6, 
      title: "Financial Accounting Reporting",
      description: "Pelajari dasar pelaporan keuangan dengan standar internasional terbaik...",
      instructorName: "Jenna Ortega",
      instructorRole: <>Senior Accountant di <b>Gojek</b></>,
      instructorAvatar: Avatar_7,
      rating: 4,
      reviews: 86,
      price: "Rp 300K"
    },
    {
      image: Financial_Analyst_7, 
      title: "Financial Accounting Reporting",
      description: "Pelajari dasar pelaporan keuangan dengan standar internasional terbaik...",
      instructorName: "Jenna Ortega",
      instructorRole: <>Senior Accountant di <b>Gojek</b></>,
      instructorAvatar: Avatar_2,
      rating: 4,
      reviews: 86,
      price: "Rp 300K"
    }
  ];

  return (
    <div style={{ backgroundColor: '#fffaf0', minHeight: '100vh' }}>
      <Header setView={setView} />

      <div className="container">
        <main className="py-4">
          <h4 className="fw-bold mb-1">Koleksi Video Pembelajaran Unggulan</h4>
          <p className="text-muted small mb-4">Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!</p>

          
          <div className="d-flex gap-3 mb-4 overflow-x-auto pb-2" style={{ whiteSpace: 'nowrap' }}>
            <span className="text-danger fw-bold border-bottom border-2 border-danger pb-1" style={{ cursor: 'pointer' }}>Semua Kelas</span>
            <span className="text-muted" style={{ cursor: 'pointer' }}>Pemasaran</span>
            <span className="text-muted" style={{ cursor: 'pointer' }}>Desain</span>
            <span className="text-muted" style={{ cursor: 'pointer' }}>Pengembangan Diri</span>
            <span className="text-muted" style={{ cursor: 'pointer' }}>Bisnis</span>
          </div>

          <div className="row g-4">
            {coursesData.map((course, index) => (
              <CourseCard key={index} {...course} />
            ))}
          </div>

         
          <section className="my-5 p-5 text-white text-center rounded-3" style={{ 
            background: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070")',
            backgroundSize: 'cover'
          }}>
            <h4 className="fw-bold mb-2">Mau Belajar Lebih Banyak?</h4>
            <p className="small text-white-50 mb-4">Daftarkan dirimu untuk mendapatkan informasi terbaru.</p>
            <div className="mx-auto input-group" style={{ maxWidth: '450px' }}>
              <input type="email" className="form-control" placeholder="Masukkan Emailmu" />
              <button className="btn btn-warning fw-bold" type="button">Subscribe</button>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Beranda;