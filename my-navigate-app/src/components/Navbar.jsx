import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.brand}>MyApp</h2>
      <div style={styles.links}>
        <NavLink to='/home' style={({ isActive }) => isActive ? styles.active : styles.link}>
          Home
        </NavLink>
        <NavLink to='/login' style={({ isActive }) => isActive ? styles.active : styles.link}>
          Login
        </NavLink>
        <NavLink to='/dash' style={({ isActive }) => isActive ? styles.active : styles.link}>
          Dashboard
        </NavLink>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem 2rem',
    backgroundColor: '#1e1e2e',
  },
  brand: {
    color: '#fff',
    margin: 0,
  },
  links: {
    display: 'flex',
    gap: '1.5rem',
  },
  link: {
    color: '#aaa',
    textDecoration: 'none',
    fontWeight: '500',
  },
  active: {
    color: '#ffd700',
    textDecoration: 'none',
    fontWeight: '700',
    borderBottom: '2px solid #ffd700',
  },
}

export default Navbar