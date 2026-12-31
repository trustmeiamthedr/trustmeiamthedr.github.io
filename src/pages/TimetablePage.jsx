import React, { useEffect } from 'react';
import Breadcrumbs from '../components/Breadcrumbs';
import { contact, infoBar } from '../data';

const TimetablePage = () => {
  useEffect(() => { document.title = '진료시간표 | 경희무교로한의원'; }, []);
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <h1>진료시간표</h1>
          <p>내원 전 진료 시간과 휴진 안내를 확인해 주세요.</p>
        </div>
      </div>
      <Breadcrumbs title="진료시간표" />
      <main className="container" style={{ paddingTop: '56px', paddingBottom: '80px' }}>
        <div className="timetable-summary">
          <article className="timetable-summary-card">
            <h3>월요일–금요일</h3>
            <div className="time">09:30–19:00</div>
            <p>점심시간 없이 진료합니다.</p>
          </article>
          <article className="timetable-summary-card">
            <h3>토요일</h3>
            <div className="time">10:00–12:00</div>
            <p>토요일은 격주 휴진이오니 미리 문의 후 예약해주세요. (1/2, 1/16, 1/30 토요일 휴진)</p>
          </article>
          <article className="timetable-summary-card">
            <h3>일요일·공휴일</h3>
            <div className="time">휴진</div>
            <p>공휴일 진료 여부는 내원 전 확인해 주세요.</p>
          </article>
        </div>
        <section className="closed-list" aria-labelledby="closed-title">
          <h2 id="closed-title" style={{ fontSize: '24px', marginBottom: '12px' }}>휴진 및 토요일 진료 확인</h2>
          <ul>
            <li><strong>일요일</strong> · 정기 휴진</li>
            <li><strong>공휴일</strong> · 휴진</li>
            <li><strong>토요일</strong> · 10:00–12:00, 토요일은 격주 휴진이오니 미리 문의 후 예약해주세요. (1/2, 1/16, 1/30 토요일 휴진)</li>
            <li><strong>임시 휴진</strong> · 학회·개인 사정 등으로 바뀔 수 있어 예약 시 최종 확인을 권장합니다.</li>
          </ul>
          <div className="doctor-cta-row">
            <a className="primary" href={infoBar.booking} target="_blank" rel="noopener noreferrer">네이버 예약에서 확인</a>
            <a className="secondary" href={`tel:${contact.phone}`}>전화 {contact.phone}</a>
          </div>
        </section>
      </main>
    </>
  );
};

export default TimetablePage;
