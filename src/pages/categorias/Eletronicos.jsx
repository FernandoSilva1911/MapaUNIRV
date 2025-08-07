import { Link } from 'react-router-dom';

/**
 * Componente da categoria Eletrônicos
 * Este é um exemplo de rota aninhada que será renderizada dentro do Outlet
 * da página Produtos
 */
function Eletronicos() {
  // Lista de produtos eletrônicos para demonstração
  const produtos = [
    { id: 1, nome: 'Smartphone Galaxy', preco: 'R$ 1.200,00' },
    { id: 2, nome: 'Notebook Dell', preco: 'R$ 2.500,00' },
    { id: 3, nome: 'Tablet iPad', preco: 'R$ 1.800,00' },
    { id: 4, nome: 'Smartwatch', preco: 'R$ 800,00' }
  ];

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-slate-800 mb-4">📱 Eletrônicos</h2>
      <p className="text-gray-600 mb-6">Confira nossa seleção de produtos eletrônicos:</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {produtos.map(produto => (
          <div key={produto.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h4 className="text-xl font-semibold text-gray-800 mb-2">{produto.nome}</h4>
            <p className="text-2xl font-bold text-green-600 mb-4">{produto.preco}</p>
            {/* Link para uma página específica do produto */}
            <Link 
              to={`/produto/${produto.id}`} 
              className="inline-block w-full px-4 py-2 bg-blue-500 text-white text-center rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
            >
              Ver detalhes
            </Link>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-blue-800 mb-4">💡 Esta é uma rota aninhada!</h3>
        <p className="text-gray-700">
          Este componente é renderizado dentro do <code className="bg-gray-200 px-2 py-1 rounded text-sm">&lt;Outlet /&gt;</code> 
          da página Produtos, mantendo o layout pai.
        </p>
      </div>
    </div>
  );
}

export default Eletronicos;