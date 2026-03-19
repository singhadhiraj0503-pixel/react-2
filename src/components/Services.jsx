import React from 'react'

const Services = () => {
  return (
    <div className='services'>
      <div className="service1">
        <div className="top">
          <p className='head'>Services</p>
          <p className='head-text'>Explore our full range of coaching, training, and tennis experiences. From first serve to match point — we've got the right program for you.</p>
        </div>
        <div className="bottom">
          <button>Explore more<i class="ri-arrow-right-up-line"></i></button>
        </div>
      </div>
      <div className="service2">
        <div className="top">
          <p>Training Programs</p>
        </div>
        <div className="bottom">
          <p>Programs designed for all ages and abilities</p>
          <i class="ri-arrow-right-up-long-line"></i>
        </div>
      </div>
      <div className="service3">
        <div className="box1">
          <p>Court Access</p>
          <h4>Hourly Court Rental</h4>
        </div>
        <div className="box2">
          <p>Step into a space bült for players — to grow, compete, and thrive.</p>
          <div className="arrows">
            <i class="ri-arrow-left-line"></i>
            <i class="ri-arrow-right-line"></i>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services