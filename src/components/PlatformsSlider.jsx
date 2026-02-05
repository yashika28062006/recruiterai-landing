import React, { useEffect, useRef } from 'react';

const logos = ["LinkedIn","Naukri","Indeed","AngelList","Instahyre","Wellfound","IIMJobs","Glassdoor","Monster","Cutshort"];

const PlatformsSlider = () => {
  const sliderRef = useRef();
  useEffect(() => {
    const slider = sliderRef.current;
    let scrollAmount = 0;
    const interval = setInterval(() => {
      scrollAmount += 1;
      if(scrollAmount >= slider.scrollWidth / 2) scrollAmount = 0;
      slider.scrollLeft = scrollAmount;
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <section>
      <div className="container">
        <h2 className="text-center">Post Once, Reach Everywhere</h2>
        <div className="platform-slider" ref={sliderRef}>
          {logos.concat(logos).map((l,i)=>(<div key={i}>{l}</div>))}
        </div>
      </div>
    </section>
  );
};

export default PlatformsSlider;
