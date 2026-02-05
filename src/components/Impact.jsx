import React from 'react';

const metrics = [
  { title: "Faster Screening", value: "10x", desc: "AI parses 250+ apps/day vs 25 manually" },
  { title: "Faster Time-to-Hire", value: "70%", desc: "Timeline drops from 42 days to 12" },
  { title: "More Interview Capacity", value: "25x", desc: "AI conducts 200+ automated screening interviews daily" },
  { title: "Application Completion", value: "95%", desc: "Smart forms reduce candidate drop-off" },
  { title: "More Qualified Applications", value: "89%", desc: "AI job description optimizer attracts top candidates" },
  { title: "Lower Recruitment Costs", value: "80%", desc: "Saves vs agencies/software subscriptions" },
  { title: "Reduction in Bad Hires", value: "50%", desc: "AI skills assessment improves hiring accuracy" },
];

const Impact = () => (
  <section>
    <div className="container">
      <h2 className="text-center">The RecruiterAI Advantage</h2>
      <div style={{display:'flex', flexWrap:'wrap', justifyContent:'center', marginTop:'40px'}}>
        {metrics.map((m,i)=>(
          <div key={i} className="metric-card" data-aos="zoom-in" data-aos-delay={i*100}>
            <h3>{m.value}</h3>
            <h4>{m.title}</h4>
            <p>{m.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Impact;
