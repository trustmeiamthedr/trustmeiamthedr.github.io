import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { menuItems, contact, title, departments, infoBar } from '../data';
import logoImg from '../assets/images/logo_final.png';
import { ChevronDown, ChevronUp, Clock, MapPin, Menu, X } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubMenuOpen, setMobileSubMenuOpen] = useState(false);
  const closeMobile = () => { setMobileMenuOpen(false); setMobileSubMenuOpen(false); };

  return (
    <>
      <div className="top-bar">
        <div className="container flex justify-between align-center">
          <span className="top-bar-item"><MapPin size={14} aria-hidden="true" /> {contact.address}</span>
          <span className="top-bar-item"><Clock size={14} aria-hidden="true" /> 평일 09:30–19:00 · 토요일 10:00–12:00 (격주 휴진, 미리 문의 후 예약)</span>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-main flex justify-between align-center">
          <button type="button" className="mobile-menu-btn" aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
          <Link to="/" className="site-logo" onClick={closeMobile} aria-label="경희무교로한의원 홈">
            <img src={logoImg} alt="" aria-hidden="true" />
            <span className="site-logo-text"><strong>{title.slice(0, 2)}</strong>{title.slice(2)}</span>
          </Link>
          <nav className="desktop-menu" aria-label="주요 메뉴">
            {menuItems.map((item) => item.name === '진료과목' ? (
              <div key={item.name} className="dropdown-container">
                <Link to={item.link} className="nav-link">{item.name} <ChevronDown size={15} aria-hidden="true" /></Link>
                <div className="dropdown-menu">
                  {departments.map((dept) => <Link key={dept.name} to={dept.link} className="dropdown-item">{dept.label}</Link>)}
                </div>
              </div>
            ) : <Link key={item.name} to={item.link} className="nav-link">{item.name}</Link>)}
          </nav>
          <div className="header-actions">
            <a className="header-phone" href={`tel:${contact.phone}`}>{contact.phone}</a>
            <a className="header-booking" href={infoBar.booking} target="_blank" rel="noopener noreferrer">예약하기</a>
          </div>
        </div>
        {mobileMenuOpen && (
          <nav className="mobile-menu" aria-label="모바일 메뉴">
            {menuItems.map((item) => item.name === '진료과목' ? (
              <div key={item.name}>
                <button type="button" className="nav-link" style={{ width: '100%', background: 'none', border: 0, textAlign: 'left', display: 'flex', justifyContent: 'space-between' }} onClick={() => setMobileSubMenuOpen(!mobileSubMenuOpen)} aria-expanded={mobileSubMenuOpen}>
                  {item.name}{mobileSubMenuOpen ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}
                </button>
                {mobileSubMenuOpen && <div className="mobile-submenu">{departments.map((dept) => <Link key={dept.name} to={dept.link} onClick={closeMobile}>{dept.label}</Link>)}</div>}
              </div>
            ) : <Link key={item.name} to={item.link} className="nav-link" onClick={closeMobile}>{item.name}</Link>)}
          </nav>
        )}
      </header>
    </>
  );
};

export default Header;
