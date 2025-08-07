import { NavLink, useNavigate } from 'react-router-dom';

/**
 * Componente de navegação principal
 * Demonstra o uso de NavLink para navegação com estilos ativos
 */
function Navbar() {
  const navigate = useNavigate();
  
  // Verifica se o usuário está logado
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  // Função de logout
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-8 py-4">
        {/* Logo/Brand */}
        <div className="text-xl font-bold">
          <NavLink 
            to="/" 
            className="text-white hover:text-yellow-300 transition-colors duration-300"
          >
            🚀 React Router Demo
          </NavLink>
        </div>

        {/* Links de navegação */}
        <div className="flex items-center gap-2">
          {/* 
            NavLink é similar ao Link, mas adiciona automaticamente 
            a classe 'active' quando a rota está ativa 
          */}
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                isActive 
                  ? 'bg-white/20 text-white shadow-md border-b-2 border-yellow-300' 
                  : 'text-white hover:bg-white/10 hover:-translate-y-0.5'
              }`
            }
            end // 'end' garante que só seja ativo na rota exata
          >
            🏠 Home
          </NavLink>

          <NavLink 
            to="/sobre" 
            className={({ isActive }) => 
              `px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                isActive 
                  ? 'bg-white/20 text-white shadow-md border-b-2 border-yellow-300' 
                  : 'text-white hover:bg-white/10 hover:-translate-y-0.5'
              }`
            }
          >
            📋 Sobre
          </NavLink>

          <NavLink 
            to="/produtos" 
            className={({ isActive }) => 
              `px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                isActive 
                  ? 'bg-white/20 text-white shadow-md border-b-2 border-yellow-300' 
                  : 'text-white hover:bg-white/10 hover:-translate-y-0.5'
              }`
            }
          >
            🛍️ Produtos
          </NavLink>

          <NavLink 
            to="/usuario/123" 
            className={({ isActive }) => 
              `px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                isActive 
                  ? 'bg-white/20 text-white shadow-md border-b-2 border-yellow-300' 
                  : 'text-white hover:bg-white/10 hover:-translate-y-0.5'
              }`
            }
          >
            👤 Usuário
          </NavLink>

          {/* Links condicionais baseados na autenticação */}
          {isAuthenticated ? (
            <>
              <NavLink 
                to="/dashboard" 
                className={({ isActive }) => 
                  `px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                    isActive 
                      ? 'bg-white/20 text-white shadow-md border-b-2 border-yellow-300' 
                      : 'text-white hover:bg-white/10 hover:-translate-y-0.5'
                  }`
                }
              >
                📊 Dashboard
              </NavLink>
              <button 
                onClick={handleLogout} 
                className="ml-2 px-4 py-2 bg-red-500 text-white rounded-md font-medium hover:bg-red-600 transition-all duration-300 hover:-translate-y-0.5"
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <NavLink 
              to="/login" 
              className={({ isActive }) => 
                `px-4 py-2 rounded-md font-medium transition-all duration-300 border-2 border-green-400 ${
                  isActive 
                    ? 'bg-green-500 text-white shadow-md' 
                    : 'bg-green-400/80 text-white hover:bg-green-500 hover:-translate-y-0.5'
                }`
              }
            >
              🔐 Login
            </NavLink>
          )}
        </div>
      </div>
      
      {/* Versão responsiva para mobile */}
      <div className="md:hidden px-4 pb-4">
        <div className="flex flex-col gap-2">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `px-4 py-2 rounded-md font-medium text-center transition-all duration-300 ${
                isActive 
                  ? 'bg-white/20 text-white shadow-md' 
                  : 'text-white hover:bg-white/10'
              }`
            }
            end
          >
            🏠 Home
          </NavLink>
          
          <NavLink 
            to="/sobre" 
            className={({ isActive }) => 
              `px-4 py-2 rounded-md font-medium text-center transition-all duration-300 ${
                isActive 
                  ? 'bg-white/20 text-white shadow-md' 
                  : 'text-white hover:bg-white/10'
              }`
            }
          >
            📋 Sobre
          </NavLink>
          
          <NavLink 
            to="/produtos" 
            className={({ isActive }) => 
              `px-4 py-2 rounded-md font-medium text-center transition-all duration-300 ${
                isActive 
                  ? 'bg-white/20 text-white shadow-md' 
                  : 'text-white hover:bg-white/10'
              }`
            }
          >
            🛍️ Produtos
          </NavLink>
          
          <NavLink 
            to="/usuario/123" 
            className={({ isActive }) => 
              `px-4 py-2 rounded-md font-medium text-center transition-all duration-300 ${
                isActive 
                  ? 'bg-white/20 text-white shadow-md' 
                  : 'text-white hover:bg-white/10'
              }`
            }
          >
            👤 Usuário
          </NavLink>
          
          {isAuthenticated ? (
            <>
              <NavLink 
                to="/dashboard" 
                className={({ isActive }) => 
                  `px-4 py-2 rounded-md font-medium text-center transition-all duration-300 ${
                    isActive 
                      ? 'bg-white/20 text-white shadow-md' 
                      : 'text-white hover:bg-white/10'
                  }`
                }
              >
                📊 Dashboard
              </NavLink>
              <button 
                onClick={handleLogout} 
                className="px-4 py-2 bg-red-500 text-white rounded-md font-medium hover:bg-red-600 transition-colors duration-300"
              >
                🚪 Logout
              </button>
            </>
          ) : (
            <NavLink 
              to="/login" 
              className={({ isActive }) => 
                `px-4 py-2 rounded-md font-medium text-center transition-all duration-300 border-2 border-green-400 ${
                  isActive 
                    ? 'bg-green-500 text-white shadow-md' 
                    : 'bg-green-400/80 text-white hover:bg-green-500'
                }`
              }
            >
              🔐 Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;