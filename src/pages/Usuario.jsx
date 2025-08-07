import { useParams, useSearchParams, Link } from 'react-router-dom';

/**
 * Componente da página de Usuário
 * Demonstra o uso de useParams para capturar parâmetros da URL
 * e useSearchParams para query parameters
 */
function Usuario() {
  // useParams captura os parâmetros definidos na rota (ex: /usuario/:id)
  const { id } = useParams();
  
  // useSearchParams trabalha com query parameters (ex: ?nome=João&idade=25)
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Capturando query parameters específicos
  const nome = searchParams.get('nome') || 'Usuário';
  const idade = searchParams.get('idade') || 'Não informada';

  // Função para adicionar query parameters
  const adicionarParametros = () => {
    setSearchParams({
      nome: 'João Silva',
      idade: '28',
      cidade: 'São Paulo'
    });
  };

  // Função para limpar query parameters
  const limparParametros = () => {
    setSearchParams({});
  };

  return (
    <div className="max-w-6xl mx-auto p-8 font-sans">
      <h1 className="text-4xl font-bold text-slate-800 mb-6 border-b-4 border-blue-500 pb-2">
        👤 Perfil do Usuário
      </h1>
      
      <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500 mb-8">
        <h2 className="text-2xl font-semibold text-slate-700 mb-6">📊 Informações capturadas da URL:</h2>
        
        {/* Exibindo o parâmetro da rota */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">🆔 ID do Usuário (useParams):</h3>
          <p className="bg-orange-400 text-white px-4 py-2 rounded font-bold inline-block mb-2">{id}</p>
          <br />
          <small className="text-gray-600">Capturado da rota: /usuario/:id</small>
        </div>

        {/* Exibindo query parameters */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">🔍 Query Parameters (useSearchParams):</h3>
          <div className="space-y-2 mb-3">
            <p className="text-gray-700"><strong>Nome:</strong> {nome}</p>
            <p className="text-gray-700"><strong>Idade:</strong> {idade}</p>
            <p className="text-gray-700"><strong>Cidade:</strong> {searchParams.get('cidade') || 'Não informada'}</p>
          </div>
          <small className="text-gray-600">Capturados da query string: ?nome=valor&idade=valor</small>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-8">
        <button 
          onClick={adicionarParametros} 
          className="px-6 py-3 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
        >
          ➕ Adicionar Query Parameters
        </button>
        <button 
          onClick={limparParametros} 
          className="px-6 py-3 bg-gray-500 text-white rounded-md font-medium hover:bg-gray-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
        >
          🗑️ Limpar Parameters
        </button>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500 mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">🔗 Teste outros usuários:</h3>
        <div className="flex flex-wrap gap-3">
          <Link 
            to="/usuario/456?nome=Maria&idade=30" 
            className="inline-block px-5 py-3 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
          >
            👩 Usuário 456 - Maria
          </Link>
          <Link 
            to="/usuario/789?nome=Pedro&idade=35&cidade=Rio de Janeiro" 
            className="inline-block px-5 py-3 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
          >
            👨 Usuário 789 - Pedro
          </Link>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-blue-800 mb-4">💡 Conceitos importantes:</h3>
        <ul className="text-gray-700 space-y-2">
          <li><strong>useParams:</strong> Captura parâmetros da rota (ex: :id, :slug)</li>
          <li><strong>useSearchParams:</strong> Trabalha com query parameters (?key=value)</li>
          <li><strong>Parâmetros dinâmicos:</strong> Permitem rotas flexíveis e reutilizáveis</li>
        </ul>
      </div>
    </div>
  );
}

export default Usuario;