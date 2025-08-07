import { useNavigate } from 'react-router-dom';

/**
 * Componente da página Sobre
 * Demonstra o uso do hook useNavigate para navegação programática
 */
function Sobre() {
  // useNavigate é um hook que retorna uma função para navegação programática
  const navigate = useNavigate();

  // Função para voltar à página anterior
  const voltarPagina = () => {
    navigate(-1); // -1 volta uma página no histórico
  };

  // Função para ir para uma rota específica
  const irParaHome = () => {
    navigate('/'); // Navega para a rota raiz (Home)
  };

  // Função para navegar com substituição no histórico
  const irParaProdutos = () => {
    navigate('/produtos', { replace: true }); // replace: true substitui a entrada atual no histórico
  };

  return (
    <div className="max-w-6xl mx-auto p-8 font-sans">
      <h1 className="text-4xl font-bold text-slate-800 mb-6 border-b-4 border-blue-500 pb-2">
        📋 Sobre Nós
      </h1>
      
      <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500 mb-8">
        <p className="text-gray-700 mb-6">
          Esta é uma página de exemplo que demonstra diferentes formas de navegação 
          no React Router DOM.
        </p>
        
        <h2 className="text-2xl font-semibold text-slate-700 mb-4">🚀 Recursos demonstrados:</h2>
        <ul className="text-gray-700 space-y-2">
          <li><strong>useNavigate:</strong> Hook para navegação programática</li>
          <li><strong>Navegação por botões:</strong> Alternativa aos Links</li>
          <li><strong>Histórico do navegador:</strong> Controle do histórico de navegação</li>
        </ul>
      </div>

      <div className="flex flex-wrap gap-4 mb-8">
        {/* Botão que usa navigate(-1) para voltar */}
        <button 
          onClick={voltarPagina} 
          className="px-6 py-3 bg-gray-500 text-white rounded-md font-medium hover:bg-gray-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
        >
          ⬅️ Voltar
        </button>
        
        {/* Botão que navega para uma rota específica */}
        <button 
          onClick={irParaHome} 
          className="px-6 py-3 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
        >
          🏠 Ir para Home
        </button>
        
        {/* Botão que navega substituindo o histórico */}
        <button 
          onClick={irParaProdutos} 
          className="px-6 py-3 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
        >
          🛍️ Ir para Produtos (replace)
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-blue-800 mb-4">
          💡 Diferença entre Link e useNavigate:
        </h3>
        <ul className="text-gray-700 space-y-2">
          <li><strong>Link:</strong> Usado para navegação declarativa (JSX)</li>
          <li><strong>useNavigate:</strong> Usado para navegação programática (funções)</li>
        </ul>
      </div>
    </div>
  );
}

export default Sobre;