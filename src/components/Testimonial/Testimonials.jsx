import React from 'react';

const testimonials = [
  { 
    quote: "We went from 6 weeks to hire a developer to just 10 days. RecruiterAI handled everything from screening to scheduling.", 
    name: "Rahul Mehta", 
    title: "Founder, TechStart Solutions",
    photo: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  { 
    quote: "AI automation reduced our hiring time by 60% and improved candidate quality dramatically.", 
    name: "Priya Sharma", 
    title: "HR Manager, GrowthCo",
    photo: "https://randomuser.me/api/portraits/women/44.jpg"
  },
];

const Testimonials = () => (
  <section>
    <div className="container">
      <h2 className="text-center">What Founders & HRs Say</h2>
      <div style={{display:'flex', justifyContent:'center', flexWrap:'wrap', marginTop:'30px', gap:'20px'}}>
        {testimonials.map((t,i)=>(
          <div key={i} className="testimonial-card" data-aos="fade-up" data-aos-delay={i*100} style={{maxWidth:'250px', textAlign:'center'}}>
            <img src={t.photo} alt={t.name} style={{width:'70px', height:'70px', borderRadius:'50%', marginBottom:'10px'}} />
            <p>"{t.quote}"</p>
            <strong>{t.name}</strong><br/>
            <small>{t.title}</small>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
