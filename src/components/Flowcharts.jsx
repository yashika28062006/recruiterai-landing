import React from 'react';

const flowcharts = [
  { title: "Automated Candidate Screening", steps: ["New Application", "AI Resume Screening", "Auto-send Screening Questions", "Decision: Score >75%", "Interview Scheduled"], benefit: "Screen 250+ applications in minutes vs. 8 hours manually" },
  { title: "Multi-Stage Interview Automation", steps: ["Candidate accepts interview", "AI Video Interview", "AI Scoring", "Decision: Score>80%", "Offer/Reject"], benefit: "Reduce time-to-hire from 42 days to 12 days" },
  { title: "Passive Candidate Re-engagement", steps: ["Candidate rejected 60-74%", "Add to Future Talent DB", "Wait 3 months", "New Role?", "Fast-track if interested"], benefit: "Build a qualified talent pipeline automatically" }
];

const Flowcharts = () => (
  <section>
    <div className="container">
      <h2 className="text-center">AI Recruiting Software That Works Like Your Own HR Team</h2>
      <p className="text-center">Build custom hiring workflows in minutes. No coding required.</p>
      <div style={{display:'flex', justifyContent:'space-around', flexWrap:'wrap', marginTop:'40px'}}>
        {flowcharts.map((f,i)=>(
          <div key={i} className="flowchart-card" data-aos="fade-right" data-aos-delay={i*150}>
            <h3>{f.title}</h3>
            <ul>{f.steps.map((s,j)=><li key={j}>{s}</li>)}</ul>
            <p style={{marginTop:'10px', fontWeight:'bold'}}>{f.benefit}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Flowcharts;
