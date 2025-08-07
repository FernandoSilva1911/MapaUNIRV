import { Link, Outlet, useLocation } from 'react-router-dom';

/**
 * Componente da página de Produtos
 * Demonstra o uso de rotas aninhadas com Outlet
 * e useLocation para informações sobre a rota atual
 */
function Produtos() {
  // useLocation fornece informações sobre a localização atual
  const location = useLocation();

  return (
    <div className="max-w-6xl mx-auto p-8 font-sans">
      <h1 className="text-4xl font-bold text-slate-800 mb-6 border-b-4 border-blue-500 pb-2">
        🛍️ Produtos
      </h1>
      
      <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500 mb-8">
        <p className="text-gray-700 mb-4">
          Esta página demonstra <strong>rotas aninhadas</strong> no React Router.
        </p>
        
        {/* Navegação para as rotas aninhadas */}
        <nav className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">📂 Categorias:</h3>
          <div className="flex flex-wrap gap-3">
            {/* Links para rotas aninhadas - note que são relativos */}
            <Link 
              to="eletronicos" 
              className={`px-5 py-3 rounded-md font-medium transition-all duration-300 ${
                location.pathname.includes('eletronicos') 
                  ? 'bg-red-500 text-white shadow-md' 
                  : 'bg-blue-500 text-white hover:bg-blue-600 hover:-translate-y-1 shadow-md hover:shadow-lg'
              }`}
            >
              📱 Eletrônicos
            </Link>
            <Link 
              to="roupas" 
              className={`px-5 py-3 rounded-md font-medium transition-all duration-300 ${
                location.pathname.includes('roupas') 
                  ? 'bg-red-500 text-white shadow-md' 
                  : 'bg-blue-500 text-white hover:bg-blue-600 hover:-translate-y-1 shadow-md hover:shadow-lg'
              }`}
            >
              👕 Roupas
            </Link>
            <Link 
              to="livros" 
              className={`px-5 py-3 rounded-md font-medium transition-all duration-300 ${
                location.pathname.includes('livros') 
                  ? 'bg-red-500 text-white shadow-md' 
                  : 'bg-blue-500 text-white hover:bg-blue-600 hover:-translate-y-1 shadow-md hover:shadow-lg'
              }`}
            >
              📚 Livros
            </Link>
          </div>
        </nav>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
        <h3 className="text-xl font-semibold text-blue-800 mb-4">
          📍 Informações da rota atual (useLocation):
        </h3>
        <div className="space-y-2 text-gray-700">
          <p><strong>Pathname:</strong> <code className="bg-gray-200 px-2 py-1 rounded text-sm">{location.pathname}</code></p>
          <p><strong>Search:</strong> <code className="bg-gray-200 px-2 py-1 rounded text-sm">{location.search || 'Nenhum'}</code></p>
          <p><strong>Hash:</strong> <code className="bg-gray-200 px-2 py-1 rounded text-sm">{location.hash || 'Nenhum'}</code></p>
        </div>
      </div>

      {/* 
        Outlet é onde os componentes das rotas aninhadas serão renderizados
        É essencial para o funcionamento das rotas aninhadas
      */}
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">
          📦 Conteúdo da categoria selecionada:
        </h3>
        <div className="bg-white border-2 border-dashed border-blue-300 rounded-lg p-8 min-h-[200px]">
          <Outlet />
          {/* Se nenhuma rota aninhada estiver ativa, mostra uma mensagem padrão */}
          {location.pathname === '/produtos' && (
            <div className="text-center text-gray-500 italic py-8">
              <p>👆 Selecione uma categoria acima para ver os produtos</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-blue-800 mb-4">
          💡 Conceitos de Rotas Aninhadas:
        </h3>
        <ul className="text-gray-700 space-y-2">
          <li><strong>Outlet:</strong> Componente que renderiza rotas filhas</li>
          <li><strong>Rotas relativas:</strong> Links sem "/" são relativos à rota pai</li>
          <li><strong>useLocation:</strong> Hook que fornece informações da rota atual</li>
          <li><strong>Layout compartilhado:</strong> A estrutura da página pai é mantida</li>
        </ul>
      </div>
    </div>
  );
}

export default Produtos;