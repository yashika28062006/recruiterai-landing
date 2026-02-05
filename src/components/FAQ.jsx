import React, { useState } from 'react';

const faqs = [
  "How does AI screening work?",
  "Does RecruiterAI integrate with our existing ATS?",
  "What's the pricing structure?",
  "How long does setup take?",
  "Is candidate data secure?"
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <section>
      <div className="container">
        <h2 className="text-center">FAQ</h2>
        <div style={{marginTop:'30px'}}>
          {faqs.map((q,i)=>(
            <div key={i} className="faq-card" onClick={() => setOpenIndex(openIndex===i?null:i)}>
              <strong>{q}</strong>
              {openIndex===i && <p style={{marginTop:'10px'}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
