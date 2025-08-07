import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

/**
 * Componente de Login
 * Demonstra autenticação simples e redirecionamento após login
 */
function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  
  const navigate = useNavigate();
  const location = useLocation();

  // Captura a rota de onde o usuário veio (para redirecionar após login)
  const from = location.state?.from?.pathname || '/dashboard';

  // Função de login simulada
  const handleLogin = (e) => {
    e.preventDefault();
    setErro('');

    // Validação simples para demonstração
    if (email === 'admin@exemplo.com' && senha === '123456') {
      // Simula autenticação salvando no localStorage
      localStorage.setItem('isAuthenticated', 'true');
      
      // Redireciona para a página que o usuário tentou acessar
      navigate(from, { replace: true });
    } else {
      setErro('Email ou senha incorretos');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8 font-sans">
      <div className="max-w-md mx-auto">
        <h1 className="text-4xl font-bold text-slate-800 mb-8 text-center">
          🔐 Login
        </h1>
        
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-lg border">
          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              📧 Email:
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@exemplo.com"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="senha" className="block text-sm font-medium text-gray-700 mb-2">
              🔑 Senha:
            </label>
            <input
              type="password"
              id="senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="123456"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            />
          </div>

          {erro && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
              {erro}
            </div>
          )}

          <button 
            type="submit" 
            className="w-full bg-blue-500 text-white py-3 px-4 rounded-md font-medium hover:bg-blue-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Entrar
          </button>
        </form>

        <div className="mt-8 bg-gray-50 p-6 rounded-lg border">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            🧪 Credenciais para teste:
          </h3>
          <p className="text-gray-700 mb-1">
            <strong>Email:</strong> admin@exemplo.com
          </p>
          <p className="text-gray-700">
            <strong>Senha:</strong> 123456
          </p>
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">
            💡 Conceitos demonstrados:
          </h3>
          <ul className="text-gray-700 space-y-2">
            <li><strong>useLocation:</strong> Captura informações sobre a rota atual</li>
            <li><strong>location.state:</strong> Dados passados entre rotas</li>
            <li><strong>Redirecionamento:</strong> Volta para a página original após login</li>
            <li><strong>replace: true:</strong> Substitui a entrada no histórico</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Login;