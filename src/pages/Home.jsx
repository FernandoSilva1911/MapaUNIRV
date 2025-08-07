import { Link } from 'react-router-dom';

/**
 * Componente da página inicial (Home)
 * Demonstra o uso básico de navegação com Link
 */
function Home() {
  return (
    <div className="max-w-6xl mx-auto p-8 font-sans">
      <h1 className="text-4xl font-bold text-slate-800 mb-6 border-b-4 border-blue-500 pb-2">
        🏠 Página Inicial
      </h1>
      <p className="text-lg text-gray-700 mb-8">
        Bem-vindo ao exemplo completo de React Router DOM!
      </p>
      
      <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500 mb-8">
        <h2 className="text-2xl font-semibold text-slate-700 mb-4">
          O que você pode explorar:
        </h2>
        <ul className="space-y-4">
          <li>
            {/* Link é usado para navegação interna sem recarregar a página */}
            <Link 
              to="/sobre" 
              className="inline-block px-5 py-3 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
            >
              📋 Página Sobre - Navegação básica
            </Link>
          </li>
          <li>
            {/* Exemplo de rota com parâmetros */}
            <Link 
              to="/usuario/123" 
              className="inline-block px-5 py-3 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
            >
              👤 Perfil do Usuário - Rota com parâmetros
            </Link>
          </li>
          <li>
            {/* Exemplo de rota aninhada */}
            <Link 
              to="/produtos" 
              className="inline-block px-5 py-3 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
            >
              🛍️ Produtos - Rotas aninhadas
            </Link>
          </li>
          <li>
            {/* Exemplo de rota protegida */}
            <Link 
              to="/dashboard" 
              className="inline-block px-5 py-3 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
            >
              📊 Dashboard - Rota protegida
            </Link>
          </li>
        </ul>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-blue-800 mb-4">
          💡 Dica sobre React Router:
        </h3>
        <p className="text-gray-700 leading-relaxed">
          O React Router DOM permite criar aplicações SPA (Single Page Application) 
          com navegação fluida entre páginas sem recarregar o navegador.
        </p>
      </div>
    </div>
  );
}

export default Home;