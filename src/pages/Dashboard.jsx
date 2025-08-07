import { useNavigate } from 'react-router-dom';

/**
 * Componente Dashboard - Página protegida
 * Simula uma área administrativa que requer autenticação
 */
function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Simula o logout removendo o token
    localStorage.removeItem('authToken');
    
    // Redireciona para a página de login
    navigate('/login');
  };

  return (
    <div className="max-w-6xl mx-auto p-8 font-sans">
      <h1 className="text-4xl font-bold text-slate-800 mb-6 border-b-4 border-green-500 pb-2">
        🏠 Dashboard Administrativo
      </h1>
      
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold text-green-800 mb-4">✅ Acesso autorizado!</h2>
        <p className="text-gray-700 mb-4">
          Bem-vindo à área administrativa. Esta é uma página protegida que só pode ser acessada 
          por usuários autenticados.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">📊 Estatísticas</h3>
          <p className="text-gray-600">Visualize dados e métricas importantes do sistema.</p>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">👥 Usuários</h3>
          <p className="text-gray-600">Gerencie usuários e suas permissões.</p>
        </div>
        
        <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">⚙️ Configurações</h3>
          <p className="text-gray-600">Ajuste configurações do sistema.</p>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500 mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">🔐 Sobre a proteção de rotas:</h3>
        <ul className="text-gray-700 space-y-2">
          <li>• Esta página só é acessível para usuários autenticados</li>
          <li>• O componente ProtectedRoute verifica a autenticação</li>
          <li>• Usuários não autenticados são redirecionados para /login</li>
          <li>• O token de autenticação é armazenado no localStorage</li>
        </ul>
      </div>

      <div className="flex gap-4">
        <button 
          onClick={handleLogout}
          className="px-6 py-3 bg-red-500 text-white rounded-md font-medium hover:bg-red-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
        >
          🚪 Fazer Logout
        </button>
        
        <button 
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-blue-500 text-white rounded-md font-medium hover:bg-blue-600 transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-lg"
        >
          🏠 Voltar ao Início
        </button>
      </div>
    </div>
  );
}

export default Dashboard;