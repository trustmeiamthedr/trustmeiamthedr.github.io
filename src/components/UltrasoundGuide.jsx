import React from 'react';
import { Link } from 'react-router-dom';
// TODO: 실제 초음파 진료 사진을 촬영하면 이 import 경로만 교체하세요.
import ultrasoundPhoto from '../assets/images/hydro_treatment.jpg';

const UltrasoundGuide = () => (
  <section className="ultrasound-guide">
    <div className="container">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">초음파 진료</span>
          <h2>움직이며 아픈 부위를 확인합니다</h2>
        </div>
        <Link className="section-link" to="/departments/injections">초음파 유도 약침 안내</Link>
      </div>
      <div className="ultrasound-grid">
        <figure className="ultrasound-photo ultrasound-photo-knee">
          <img src={ultrasoundPhoto} alt="초음파 탐촉자로 관절 부위를 확인하는 진료 장면" loading="lazy" />
          <figcaption>관절 주변 조직과 통증 부위를 확인합니다.</figcaption>
        </figure>
        <div className="ultrasound-copy">
          <ol className="ultrasound-steps">
            <li><strong>1. 문진과 움직임 확인</strong><span>언제, 어떤 동작에서 아픈지 먼저 듣습니다.</span></li>
            <li><strong>2. 초음파로 상태 확인</strong><span>힘줄·인대·관절 주변 조직을 화면으로 살핍니다.</span></li>
            <li><strong>3. 치료 방향 설명</strong><span>확인한 내용을 바탕으로 필요한 치료와 생활 관리를 안내합니다.</span></li>
          </ol>
        </div>
      </div>
    </div>
  </section>
);

export default UltrasoundGuide;
