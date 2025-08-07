import { Navigate, useLocation } from 'react-router-dom';

/**
 * Componente ProtectedRoute
 * Protege rotas que requerem autenticação
 * Redireciona para login se o usuário não estiver autenticado
 */
function ProtectedRoute({ children }) {
  const location = useLocation();
  
  // Verifica se o usuário está autenticado
  // Em uma aplicação real, isso seria uma verificação mais robusta
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  if (!isAuthenticated) {
    // Redireciona para login, salvando a localização atual
    // para poder voltar após o login
    return (
      <Navigate 
        to="/login" 
        state={{ from: location }} 
        replace 
      />
    );
  }

  // Se autenticado, renderiza o componente filho
  return children;
}

export default ProtectedRoute;