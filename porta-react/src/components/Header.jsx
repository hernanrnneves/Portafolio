import React, { useState, useEffect } from 'react';
import '../assets/styles/Header.css';

function Header() {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dark]);

  return (
    <header className="header-animated">
      <div className="header-content relative">
        <img src="/img/990a46ee-cc5f-4b15-b6b4-cf2151259c2d.jpeg" alt="Avatar de Hernan" className="avatar" />
        <div>
          <h1 className="titulo-animado">Hernan Neves</h1>
          <nav>
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
        <button
          className={
            "absolute top-2 right-2 flex items-center justify-center w-10 h-10 rounded-full transition-colors " +
            (dark ? "bg-gray-700" : "bg-gray-200")
          }
          style={{ border: 'none', outline: 'none', cursor: 'pointer' }}
          onClick={() => setDark(!dark)}
          aria-label="Toggle dark mode"
        >
          {dark ? (
            // Luna
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-yellow-300 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z"
              />
            </svg>
          ) : (
            // Sol
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-yellow-500 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" fill="currentColor"/>
              <g stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </g>
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;