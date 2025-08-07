import { Link } from 'react-router-dom';

/**
 * Componente da categoria Livros
 * Terceiro exemplo de rota aninhada
 */
function Livros() {
  const produtos = [
    { id: 9, nome: 'Clean Code', preco: 'R$ 89,90', autor: 'Robert Martin' },
    { id: 10, nome: 'JavaScript: The Good Parts', preco: 'R$ 79,90', autor: 'Douglas Crockford' },
    { id: 11, nome: 'React em Ação', preco: 'R$ 99,90', autor: 'Mark Thomas' },
    { id: 12, nome: 'Node.js Design Patterns', preco: 'R$ 119,90', autor: 'Mario Casciaro' }
  ];

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-slate-800 mb-4">📚 Livros</h2>
      <p className="text-gray-600 mb-6">Descubra nossa seleção de livros técnicos:</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {produtos.map(produto => (
          <div key={produto.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <h4 className="text-xl font-semibold text-gray-800 mb-2">{produto.nome}</h4>
            <p className="text-gray-600 mb-2">por {produto.autor}</p>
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
        <h3 className="text-xl font-semibold text-gray-800 mb-4">📖 Categorias de livros:</h3>
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Programação</span>
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Web Development</span>
          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">JavaScript</span>
          <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">React</span>
        </div>
      </div>
    </div>
  );
}

export default Livros;