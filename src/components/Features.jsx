import React from 'react';
import { features, aboutClinic } from '../data';
import ScrollAnimation from './ScrollAnimation';

const Features = () => (
  <section className="features-section">
    <div className="container">
      <div className="feature-split">
        <ScrollAnimation className="feature-img-container">
          <img src={aboutClinic.image} alt="경희무교로한의원 진료 안내 이미지" className="feature-img" />
        </ScrollAnimation>
        <div className="feature-content">
          <ScrollAnimation>
            <span className="section-eyebrow">한의원 소개</span>
            <h2 style={{ fontSize: '34px', margin: '8px 0 18px' }}>{aboutClinic.title}</h2>
            <p style={{ color: '#5d6d78', marginBottom: '36px', lineHeight: '1.75', fontSize: '16px' }}>{aboutClinic.text}</p>
          </ScrollAnimation>
          <div className="feature-grid">
            {features.map((feature) => (
              <ScrollAnimation key={feature.title} className="feature-item">
                <div className="feature-icon"><img src={feature.icon} alt="" aria-hidden="true" style={{ width: '50px', height: '50px', objectFit: 'contain' }} /></div>
                <div className="feature-text"><h4>{feature.title}</h4><p>{feature.text}</p></div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </div>
      <div className="trust-points" aria-label="진료 안내 요약">
        <div className="trust-point"><strong>초음파로 확인하는 통증 진료</strong><span>근골격계 상태와 움직임에 따른 변화를 진료 과정에서 확인합니다.</span></div>
        <div className="trust-point"><strong>대표원장 진료</strong><span>전문의·한의학박사·RMSK(미국 근골격초음파 자격) 보유 성기원 대표원장이 진료합니다.</span></div>
        <div className="trust-point"><strong>예약 우선 진료</strong><span>네이버 예약 또는 전화로 원하는 시간을 먼저 확인하실 수 있습니다.</span></div>
      </div>
    </div>
  </section>
);

export default Features;
