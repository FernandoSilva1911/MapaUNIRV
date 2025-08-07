import { Link, useNavigate } from 'react-router-dom';

/**
 * Componente 404 - Página não encontrada
 * Demonstra como lidar com rotas que não existem
 */
function NotFound() {
  const navigate = useNavigate();

  // Função para voltar à página anterior
  const voltarPagina = () => {
    navigate(-1);
  };

  return (
    <div className="max-w-6xl mx-auto p-8 font-sans">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-red-500 mb-4">404</h1>
          <h2 className="text-3xl font-semibold text-slate-800 mb-4">🚫 Página não encontrada</h2>
          <p className="text-gray-600 text-lg">
            Ops! A página que você está procurando não existe ou foi movida.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Link 
            to="/" 
            className="px-6 py-3 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
          >
            🏠 Ir para Home
          </Link>
          <button 
            onClick={voltarPagina} 
            className="px-6 py-3 bg-gray-500 text-white rounded-md font-medium hover:bg-gray-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
          >
            ⬅️ Voltar
          </button>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500 mb-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">🔍 Você pode tentar:</h3>
          <ul className="space-y-3">
            <li>
              <Link 
                to="/" 
                className="inline-block px-4 py-2 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
              >
                🏠 Página inicial
              </Link>
            </li>
            <li>
              <Link 
                to="/produtos" 
                className="inline-block px-4 py-2 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
              >
                🛍️ Ver produtos
              </Link>
            </li>
            <li>
              <Link 
                to="/sobre" 
                className="inline-block px-4 py-2 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
              >
                📋 Sobre nós
              </Link>
            </li>
          </ul>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-blue-800 mb-4">💡 Sobre páginas 404:</h3>
          <p className="text-gray-700">
            Esta página é renderizada quando o React Router não encontra 
            uma rota correspondente. É definida com <code className="bg-gray-200 px-2 py-1 rounded text-sm">path="*"</code> 
            nas configurações de rota.
          </p>
        </div>
      </div>
    </div>
  );
}

export default NotFound;