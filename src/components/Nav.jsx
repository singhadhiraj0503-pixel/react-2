import React from 'react'

const Nav = () => {
  return (
    <nav>
      <div className="nav-left">Horizon Courts</div>
      <div className="nav-middle">
        <a className='first' href="">About Us</a>
        <a href="">Services</a>
        <a href="">Coaches</a>
        <a href="">Events</a>
        <a href="">Contacts</a>
      </div>
      <div className="nav-right">
        <button>Book Now <i class="ri-arrow-right-up-line"></i></button>
      </div>
    </nav>
  )
}

export default Nav