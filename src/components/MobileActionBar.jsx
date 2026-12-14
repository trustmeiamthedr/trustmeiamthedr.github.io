import React from 'react';
import { contact, infoBar } from '../data';
import { CalendarCheck, Phone } from 'lucide-react';

const MobileActionBar = () => (
  <nav className="mobile-action-bar" aria-label="빠른 전화와 예약">
    <a className="call" href={`tel:${contact.phone}`}><Phone size={19} aria-hidden="true" />전화 상담</a>
    <a className="book" href={infoBar.booking} target="_blank" rel="noopener noreferrer"><CalendarCheck size={19} aria-hidden="true" />네이버 예약</a>
  </nav>
);

export default MobileActionBar;
