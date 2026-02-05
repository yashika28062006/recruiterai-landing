import React from 'react';

const Header = () => {
  return (
    <header style={{
      position:'sticky', 
      top:0, 
      background:'#fff', 
      zIndex:1000, 
      boxShadow:'0 2px 8px rgba(0,0,0,0.05)'
    }}>
      <div className="container" style={{
        display:'flex', 
        justifyContent:'space-between', 
        alignItems:'center', 
        padding:'15px 0'
      }}>
        {/* Logo */}
        <div style={{fontWeight:'800', fontSize:'1.5rem', color:'#3B82F6'}}>
          RecruiterAI
        </div>

        {/* Navigation */}
        <nav style={{display:'flex', alignItems:'center', gap:'25px'}}>
          <a href="#hero" style={{color:'#404040', fontWeight:'500'}}>Home</a>
          <a href="#flowcharts" style={{color:'#404040', fontWeight:'500'}}>How it Works</a>
          <a href="#impact" style={{color:'#404040', fontWeight:'500'}}>Impact</a>
          <a href="#platforms" style={{color:'#404040', fontWeight:'500'}}>Platforms</a>
          <a href="#testimonials" style={{color:'#404040', fontWeight:'500'}}>Testimonials</a>
          <a href="#faq" style={{color:'#404040', fontWeight:'500'}}>FAQ</a>
          <button className="btn-primary" style={{marginLeft:'15px'}}>Start Free Trial</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
