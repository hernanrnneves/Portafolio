import React from 'react';
import Header from './components/Header';
import SobreMi from './components/SobreMi';
import Proyectos from './components/Proyectos';
import Cursos from './components/Cursos';
import Contacto from './components/Contacto';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <main className="container mx-auto">
        <Header />
        <SobreMi />
        <Proyectos />
        <Cursos />
        <Contacto />
        <Footer />
      </main>
    </div>
  );
}
export default App;