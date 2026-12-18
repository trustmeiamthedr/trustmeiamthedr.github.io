import React from 'react';
import { Link } from 'react-router-dom';
import { departments } from '../data';

const summaries = {
  SpineDisk: '목·허리 통증과 디스크 관련 증상을 살펴봅니다.',
  JointPain: '무릎·고관절 등 관절 통증의 상태를 확인합니다.',
  Shoulder: '어깨 통증과 움직임 제한의 원인을 확인합니다.',
  MyofascialPain: '반복되는 근육 뭉침과 압통 부위를 살펴봅니다.',
  Diet: '체질과 생활 습관을 고려한 체중 관리 상담입니다.',
  TrafficAccident: '사고 후 통증과 불편감에 대한 진료 안내입니다.',
  Respiratory: '기침·비염 등 호흡기 불편감에 대한 상담입니다.',
  ImmuneBoosting: '기력 저하와 컨디션 관리에 대한 상담입니다.',
  Injections: '초음파로 위치를 확인하며 진행하는 통증 진료 안내입니다.',
};

// Home card titles: keep treatment names off the front page (심의 배려).
const cardTitles = {
  Injections: '통증 집중 진료',
};

// 주력 진료(통증·근골격·운동부상)를 큰 카드로 먼저 보여줍니다.
const primaryOrder = ['JointPain', 'SpineDisk', 'Shoulder', 'MyofascialPain'];
const secondaryOrder = ['TrafficAccident', 'Respiratory', 'Diet', 'ImmuneBoosting', 'Injections'];

const byName = Object.fromEntries(departments.map((dept) => [dept.name, dept]));
const primary = primaryOrder.map((name) => byName[name]).filter(Boolean);
const secondary = secondaryOrder.map((name) => byName[name]).filter(Boolean);

const titleOf = (dept) => cardTitles[dept.name] || dept.label;

const Departments = () => (
  <section className="departments-section">
    <div className="container">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">진료 안내</span>
          <h2>어디가 불편하신가요?</h2>
        </div>
        <Link className="section-link" to="/departments">전체 진료 과목 보기</Link>
      </div>
      <div className="dept-grid-renewal dept-primary-grid">
        {primary.map((dept) => (
          <Link key={dept.name} to={dept.link} aria-label={`${titleOf(dept)} 자세히 보기`}>
            <article className="dept-card dept-card-primary">
              <div className="dept-icon"><img src={dept.icon} alt="" aria-hidden="true" /></div>
              <div>
                <h4>{titleOf(dept)}</h4>
                <p>{summaries[dept.name] || dept.description}</p>
                <span className="dept-more">자세히 보기 →</span>
              </div>
            </article>
          </Link>
        ))}
      </div>
      <div className="dept-secondary-grid">
        {secondary.map((dept) => (
          <Link key={dept.name} className="dept-secondary-link" to={dept.link} aria-label={`${titleOf(dept)} 자세히 보기`}>
            <span className="dept-secondary-title">{titleOf(dept)}</span>
            <span className="dept-secondary-more" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default Departments;
