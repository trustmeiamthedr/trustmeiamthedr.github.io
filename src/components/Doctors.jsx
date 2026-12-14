import React from 'react';
import { Link } from 'react-router-dom';
import { doctor } from '../data';
import ScrollAnimation from './ScrollAnimation';
import { Phone } from 'lucide-react';

const Doctors = () => (
  <section className="doctors-section">
    <div className="container">
      <div className="section-heading">
        <div><span className="section-eyebrow">의료진 소개</span><h2>대표원장 성기원</h2></div>
        <Link className="section-link" to="/doctor">원장 소개 자세히 보기</Link>
      </div>
      <ScrollAnimation animationClass="fade-in-up">
        <div className="doctor-card">
          <div className="doctor-img"><img src={doctor.image} alt="성기원 대표원장" /></div>
          <div className="doctor-info">
            <div className="doctor-specialty">{doctor.specialty}</div>
            <div className="doctor-name">{doctor.name}</div>
            <div className="doctor-subtitle">{doctor.subtitle}</div>
            <div className="doctor-phone"><Phone size={18} aria-hidden="true" /><a href={`tel:${doctor.phone}`}>{doctor.phone}</a></div>
            <div className="doctor-greeting">{doctor.quote}</div>
            <div className="doctor-cta-row">
              <a className="primary" href={doctor.booking} target="_blank" rel="noopener noreferrer">네이버 예약</a>
              <Link className="secondary" to="/doctor">진료 철학과 약력</Link>
            </div>
          </div>
        </div>
      </ScrollAnimation>
    </div>
  </section>
);

export default Doctors;
