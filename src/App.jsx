import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importando componentes de páginas
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Usuario from './pages/Usuario';
import Produtos from './pages/Produtos';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

// Importando componentes de categorias (rotas aninhadas)
import Eletronicos from './pages/categorias/Eletronicos';
import Roupas from './pages/categorias/Roupas';
import Livros from './pages/categorias/Livros';

// Importando componentes auxiliares
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import GraficoPage from './pages/GraficoPage';
import Mapa from './pages/Mapa'; // 👈 Nova página

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/usuario" element={<Usuario />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/grafico" element={<GraficoPage />} />
        <Route path="/mapa" element={<Mapa />} /> {/* 👈 Nova rota */}
        <Route path="/login" element={<Login />} />

        {/* Exemplo de rota protegida */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

        {/* Rotas aninhadas de categorias */}
        <Route path="/categorias/eletronicos" element={<Eletronicos />} />
        <Route path="/categorias/roupas" element={<Roupas />} />
        <Route path="/categorias/livros" element={<Livros />} />

        {/* Rota 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
