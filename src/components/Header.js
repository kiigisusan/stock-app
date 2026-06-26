// Write your Header component hereimport React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <div>
      <div className="navbar_header">
        <div className="navbar-header header-center">
          <Link to="/" style={{ textDecoration: 'none' }}>
            <h3 className="header-title">Stock Market App</h3>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Header;