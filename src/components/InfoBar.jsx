import React from 'react';
import { Link } from 'react-router-dom';
import { contact, infoBar } from '../data';
import { CalendarCheck, Clock, MapPin } from 'lucide-react';

const InfoBar = () => (
  <section className="info-bar" aria-label="진료 시간과 예약 안내">
    <div className="container">
      <div className="info-grid">
        <article className="info-card">
          <div className="info-icon"><Clock size={21} aria-hidden="true" /></div>
          <h3>진료 시간</h3>
          <ul className="hours-list">
            <li><span>월요일–금요일</span><strong>09:30–19:00</strong></li>
            <li><span>토요일</span><strong>10:00–12:00</strong></li>
            <li><span>일요일·공휴일</span><strong>휴진</strong></li>
          </ul>
          <p style={{ marginTop: '12px', fontSize: '13px', fontWeight: 700, color: 'var(--primary-color)' }}>토요일은 격주 휴진이오니 미리 문의 후 예약해주세요. (1/2, 1/16, 1/30 토요일 휴진)</p>
          <Link className="card-link" to="/timetable">진료시간표 보기 →</Link>
        </article>
        <article className="info-card">
          <div className="info-icon"><MapPin size={21} aria-hidden="true" /></div>
          <h3>오시는 길</h3>
          <p>{contact.address}<br />대한체육회 건물 7층입니다.</p>
          <Link className="card-link" to="/contact">위치와 교통 안내 →</Link>
        </article>
        <article className="info-card">
          <div className="info-icon"><CalendarCheck size={21} aria-hidden="true" /></div>
          <h3>진료 예약하기</h3>
          <div className="booking-actions">
            <a className="booking-main" href={infoBar.booking} target="_blank" rel="noopener noreferrer">네이버 예약하기</a>
            <a className="booking-phone" href={`tel:${contact.phone}`}>전화 예약 {contact.phone}</a>
          </div>
        </article>
      </div>
    </div>
  </section>
);

export default InfoBar;
