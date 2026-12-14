import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { infoBar } from '../data';

const NotFound = () => {
  useEffect(() => { document.title = '페이지를 찾을 수 없습니다 | 경희무교로한의원'; }, []);
  return (
    <section className="not-found">
      <div className="container">
        <div className="not-found-code">404</div>
        <h1>찾으시는 페이지가 없습니다</h1>
        <p>주소가 바뀌었거나 삭제된 페이지일 수 있습니다.<br />홈에서 진료 안내를 다시 확인해 주세요.</p>
        <div className="not-found-actions">
          <Link className="hero-cta-secondary" to="/">홈으로 가기</Link>
          <a className="hero-cta-primary" href={infoBar.booking} target="_blank" rel="noopener noreferrer">네이버 예약하기</a>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
