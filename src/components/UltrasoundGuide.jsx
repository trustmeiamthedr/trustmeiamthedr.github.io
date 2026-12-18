import React from 'react';
import { Link } from 'react-router-dom';
// TODO: 실제 초음파 진료 사진을 촬영하면 이 import 경로만 교체하세요.
import ultrasoundPhoto from '../assets/images/hydro_treatment.jpg';

const UltrasoundGuide = () => (
  <section className="ultrasound-guide">
    <div className="container">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">내원 안내</span>
          <h2>처음 오셔도 어렵지 않습니다</h2>
        </div>
        <Link className="section-link" to="/departments">진료 안내 보기</Link>
      </div>
      <div className="ultrasound-grid">
        <figure className="ultrasound-photo ultrasound-photo-knee">
          <img src={ultrasoundPhoto} alt="초음파 탐촉자로 관절 부위를 확인하는 진료 장면" loading="lazy" />
          <figcaption>관절 주변 조직과 통증 부위를 확인합니다.</figcaption>
        </figure>
        <div className="ultrasound-copy">
          <ol className="ultrasound-steps">
            <li><strong>1. 예약하고 오세요</strong><span>네이버 예약이나 전화로 편한 시간을 잡아 주세요. 시청역·무교동 대한체육회관 7층입니다.</span></li>
            <li><strong>2. 원인을 확인합니다</strong><span>언제, 어떤 동작에서 아픈지 듣고, 초음파로 힘줄·인대·관절 주변 조직 상태를 함께 살펴봅니다.</span></li>
            <li><strong>3. 방향을 함께 정합니다</strong><span>확인한 내용을 바탕으로 치료 방향과 집에서 할 관리를 안내합니다. 무리한 치료를 권하지 않습니다.</span></li>
          </ol>
        </div>
      </div>
    </div>
  </section>
);

export default UltrasoundGuide;
