import React from 'react';
import { Link } from 'react-router-dom';
import { contact, heroSlides, infoBar } from '../data';
import { CalendarCheck, Phone } from 'lucide-react';

const Hero = () => (
  <section className="renewal-hero">
    <img className="renewal-hero-bg" src={heroSlides[0].image} alt="" aria-hidden="true" />
    <div className="container renewal-hero-inner">
      <div className="renewal-hero-copy">
        <span className="hero-eyebrow">무교동·시청역 통증·운동부상 진료</span>
        <h1>조직 <span>재생력</span>을<br />높입니다</h1>
        <p>오래된 통증, 원인부터 확인하세요. 초음파로 통증의 원인을 확인하고, 손상된 조직의 회복을 돕는 맞춤 치료를 설계합니다.</p>
        <div className="hero-second-message">
          <strong>통증 해소 및 운동능력 향상</strong>
          <span>엉킨 조직의 유착과 압박을 풀어, 통증은 지우고 운동 능력은 높이는 치료.</span>
        </div>
        <div className="hero-cta-row">
          <a className="hero-cta-primary" href={infoBar.booking} target="_blank" rel="noopener noreferrer"><CalendarCheck size={19} aria-hidden="true" />진료 예약하기</a>
          <Link className="hero-cta-transitional" to="/blog">내 증상 확인하기</Link>
          <a className="hero-cta-secondary" href={`tel:${contact.phone}`}><Phone size={18} aria-hidden="true" />{contact.phone}</a>
        </div>
        <p className="hero-cta-note">예약 버튼은 네이버 예약으로 연결됩니다. 증상별 자가 체크는 블로그에서 확인하실 수 있습니다.</p>
        <div className="hero-trust" aria-label="진료 특징">
          <span>대표원장 성기원</span>
          <span>RMSK(미국 근골격초음파 자격)</span>
          <span>서울 중구 무교로 16, 7층</span>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
