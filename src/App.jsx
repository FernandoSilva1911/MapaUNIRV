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

/**
 * Componente principal da aplicação
 * Configura todas as rotas usando React Router DOM
 * 
 * Conceitos demonstrados:
 * - BrowserRouter: Provedor de contexto de roteamento
 * - Routes: Container para todas as rotas
 * - Route: Define uma rota específica
 * - Rotas aninhadas: Rotas filhas dentro de rotas pai
 * - Rotas protegidas: Rotas que requerem autenticação
 * - Rota 404: Captura rotas não encontradas
 */
function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Router>
        {/* 
          BrowserRouter (alias Router) é o componente raiz que habilita 
          o roteamento em toda a aplicação. Ele usa a History API do navegador.
        */}
        
        {/* Navbar aparece em todas as páginas */}
        <Navbar />
        
        {/* 
          Routes é o container que define todas as rotas da aplicação.
          Apenas uma rota será renderizada por vez.
        */}
        <Routes>
          {/* 
            Rota básica - path="/" corresponde à URL raiz
            element define qual componente será renderizado
          */}
          <Route path="/" element={<Home />} />
          
          {/* Rota simples para a página Sobre */}
          <Route path="/sobre" element={<Sobre />} />
          
          {/* 
            Rota com parâmetro - :id é um parâmetro dinâmico
            Pode ser acessado no componente usando useParams()
          */}
          <Route path="/usuario/:id" element={<Usuario />} />
          
          {/* 
            Rota com rotas aninhadas
            O componente Produtos renderiza um <Outlet /> onde as rotas filhas aparecerão
          */}
          <Route path="/produtos" element={<Produtos />}>
            {/* 
              Rotas aninhadas - são renderizadas dentro do <Outlet /> do componente pai
              Note que os paths são relativos (sem "/" no início)
            */}
            <Route path="eletronicos" element={<Eletronicos />} />
            <Route path="roupas" element={<Roupas />} />
            <Route path="livros" element={<Livros />} />
          </Route>
          
          {/* 
            Rota protegida - só pode ser acessada por usuários autenticados
            ProtectedRoute verifica a autenticação antes de renderizar Dashboard
          */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Rota de login */}
          <Route path="/login" element={<Login />} />
          
          {/* 
            Rota 404 - path="*" captura todas as rotas não definidas acima
            Deve sempre ser a última rota
          */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
