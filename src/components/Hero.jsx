import React from 'react';
import { Link } from 'react-router-dom';
import { contact, heroSlides, infoBar } from '../data';
import { CalendarCheck, Phone } from 'lucide-react';

const Hero = () => (
  <section className="renewal-hero">
    <img className="renewal-hero-bg" src={heroSlides[0].image} alt="" aria-hidden="true" />
    <div className="container renewal-hero-inner">
      <div className="renewal-hero-copy">
        <span className="hero-eyebrow">바른 진단, 바른 치료 · 경희무교로한의원</span>
        <h1>조직 <span>재생력</span>을<br />높입니다</h1>
        <p>초음파로 통증의 원인을 확인하고, 손상된 조직의 회복을 돕는 맞춤 치료를 설계합니다.</p>
        <div className="hero-second-message">
          <strong>통증 해소 및 운동능력 향상</strong>
          <span>엉킨 조직의 유착과 압박을 풀어, 통증은 지우고 운동 능력은 높이는 치료.</span>
        </div>
        <div className="hero-cta-row">
          <a className="hero-cta-primary" href={infoBar.booking} target="_blank" rel="noopener noreferrer"><CalendarCheck size={19} aria-hidden="true" />네이버 예약</a>
          <a className="hero-cta-secondary" href={`tel:${contact.phone}`}><Phone size={18} aria-hidden="true" />{contact.phone}</a>
        </div>
        <div className="hero-trust" aria-label="진료 특징">
          <span>대표원장 성기원</span>
          <span>RMSK(미국 근골격초음파 자격)</span>
          <span>서울 중구 무교로 16, 7층</span>
        </div>
        <p style={{ marginTop: '22px', fontSize: '14px' }}><Link to="/departments" style={{ color: '#fff', fontWeight: 800, textDecoration: 'underline', textUnderlineOffset: '4px' }}>진료 과목 먼저 살펴보기</Link></p>
      </div>
    </div>
  </section>
);

export default Hero;
