import React from 'react'

const About = () => {
  return (
    <div className="about">
      <div className="top-left">
        <p>About Horizon</p>
      </div>
      <div className="top-right">At Horizon, we don't just play tennis — we live it. Since 2021,our club has been a home for players of all levels, from eager beginners to seasoned pros.</div>
      <div className="middle-left">
        <div className="logo">
          <i class="ri-dashboard-horizontal-fill"></i>
        </div>
        <div className="text">
          <h3>Professional hard courts with tournament-grade lighting & climate control —play in perfect conditions, in any season.</h3>
        </div>
        <div className="mode">
          <div className="contain">
            <i class="ri-toggle-fill"></i>
          </div>
          <p>Game Mode</p>
        </div>
      </div>
      <div className="middle-mid">
        <button>Private & Group Lessons</button>
      </div>
      <div className="middle-right">
        <div className="text">
          <h1>100 +</h1>
          <p className='head'>Pro Coaches</p>
          <p className='sub-head'>Certified professorals ready to boost your game frorn first serve to tournament level</p>
        </div>
        <div className="stats">
          <div className="stat">
            <p className='start'>Beginner</p>
            <div className="dots">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
            <p className='end'>55</p>
          </div>
          <div className="stat">
            <p className='start'>Intermediate</p>
            <div className="dots">  
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
            <p className='end'>40</p>
          </div>
          <div className="stat">
            <p className='start'>Advanced</p>
            <div className="dots">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
            <p className='end'>35</p>
          </div>
        </div>
      </div>
      <div className="middle-text">A few more facts about us in numbers</div>
      <div className="bottom-left">
        <h2>12 000+</h2>
        <p>Hours of play annually</p>
      </div>
      <div className="bottom-mid1">
        <h2>89%</h2>
        <p>Player Retention Rate</p>
      </div>
      <div className="bottom-mid2">
        <h2>1,200+</h2>
        <p>Active Members</p>
      </div>
      <div className="bottom-right">
        <h2>125+</h2>
        <p>Annual Tournaments</p>
      </div>
    </div>
  )
}

export default About