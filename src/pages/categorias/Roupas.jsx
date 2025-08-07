import { Link } from 'react-router-dom';

/**
 * Componente da categoria Roupas
 * Outro exemplo de rota aninhada
 */
function Roupas() {
  const produtos = [
    { id: 5, nome: 'Camiseta Polo', preco: 'R$ 89,90' },
    { id: 6, nome: 'Calça Jeans', preco: 'R$ 159,90' },
    { id: 7, nome: 'Vestido Floral', preco: 'R$ 129,90' },
    { id: 8, nome: 'Jaqueta de Couro', preco: 'R$ 299,90' }
  ];

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-slate-800 mb-4">👕 Roupas</h2>
      <p className="text-gray-600 mb-6">Explore nossa coleção de roupas da moda:</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {produtos.map(produto => (
          <div key={produto.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h4 className="text-xl font-semibold text-gray-800 mb-2">{produto.nome}</h4>
            <p className="text-2xl font-bold text-green-600 mb-4">{produto.preco}</p>
            <Link 
              to={`/produto/${produto.id}`} 
              className="inline-block w-full px-4 py-2 bg-blue-500 text-white text-center rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
            >
              Ver detalhes
            </Link>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">🎨 Filtros disponíveis:</h3>
        <div className="flex flex-wrap gap-3">
          <Link 
            to="?filtro=masculino" 
            className="px-4 py-2 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
          >
            Masculino
          </Link>
          <Link 
            to="?filtro=feminino" 
            className="px-4 py-2 bg-pink-500 text-white rounded-md font-medium hover:bg-pink-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
          >
            Feminino
          </Link>
          <Link 
            to="?filtro=infantil" 
            className="px-4 py-2 bg-yellow-500 text-white rounded-md font-medium hover:bg-yellow-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
          >
            Infantil
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Roupas;