import React from "react";

const HomePage = () => {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '48px', color: '#10b981', marginBottom: '20px' }}>
        LiveMatch
      </h1>
      <p style={{ fontSize: '18px', color: '#a1a1aa' }}>
        Футбольный матч-центр
      </p>
      <div style={{ marginTop: '40px', display: 'grid', gap: '16px', maxWidth: '600px', margin: '40px auto' }}>
        <div style={{ background: '#13131f', padding: '20px', borderRadius: '12px', border: '1px solid #2a2a3a' }}>
          <h3 style={{ color: 'white' }}>Матч 1</h3>
          <p style={{ color: '#a1a1aa' }}>Франция vs Сенегал</p>
        </div>
        <div style={{ background: '#13131f', padding: '20px', borderRadius: '12px', border: '1px solid #2a2a3a' }}>
          <h3 style={{ color: 'white' }}>Матч 2</h3>
          <p style={{ color: '#a1a1aa' }}>Аргентина vs Алжир</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
