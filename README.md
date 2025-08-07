# 🚀 Exemplo Completo - React Router DOM

Este projeto é um exemplo educacional completo que demonstra todos os principais conceitos do **React Router DOM** v6, criado especificamente para fins didáticos.

## 📚 Conceitos Demonstrados

### 1. **Configuração Básica**
- `BrowserRouter` - Provedor de contexto de roteamento
- `Routes` - Container para definir rotas
- `Route` - Definição de rotas individuais

### 2. **Navegação**
- `Link` - Navegação declarativa
- `NavLink` - Links com estado ativo
- `useNavigate` - Navegação programática

### 3. **Parâmetros de Rota**
- `useParams` - Captura parâmetros da URL (ex: `/usuario/:id`)
- `useSearchParams` - Trabalha com query parameters (ex: `?nome=valor`)

### 4. **Rotas Aninhadas**
- `Outlet` - Renderiza componentes filhos
- Rotas pai e filha
- Layout compartilhado

### 5. **Rotas Protegidas**
- Componente `ProtectedRoute`
- Verificação de autenticação
- Redirecionamento condicional

### 6. **Hooks Avançados**
- `useLocation` - Informações sobre a rota atual
- `useNavigate` - Navegação com opções avançadas

### 7. **Tratamento de Erros**
- Página 404 personalizada
- Rota catch-all (`path="*"`)

## 🗂️ Estrutura do Projeto

```
src/
├── components/
│   ├── Navbar.jsx          # Barra de navegação com NavLink
│   ├── Navbar.css          # Estilos da navbar
│   └── ProtectedRoute.jsx  # Componente para rotas protegidas
├── pages/
│   ├── Home.jsx           # Página inicial
│   ├── Sobre.jsx          # Demonstra useNavigate
│   ├── Usuario.jsx        # Demonstra useParams e useSearchParams
│   ├── Produtos.jsx       # Página com rotas aninhadas
│   ├── Dashboard.jsx      # Página protegida
│   ├── Login.jsx          # Página de autenticação
│   ├── NotFound.jsx       # Página 404
│   ├── Pages.css          # Estilos das páginas
│   └── categorias/
│       ├── Eletronicos.jsx # Rota aninhada
│       ├── Roupas.jsx     # Rota aninhada
│       └── Livros.jsx     # Rota aninhada
├── App.jsx                # Configuração principal das rotas
├── App.css                # Estilos globais
└── main.jsx              # Ponto de entrada
```

## 🛣️ Rotas Disponíveis

| Rota | Componente | Descrição |
|------|------------|-----------|
| `/` | Home | Página inicial com links para todas as seções |
| `/sobre` | Sobre | Demonstra navegação programática |
| `/usuario/:id` | Usuario | Captura parâmetros da URL |
| `/produtos` | Produtos | Layout para rotas aninhadas |
| `/produtos/eletronicos` | Eletronicos | Rota aninhada |
| `/produtos/roupas` | Roupas | Rota aninhada |
| `/produtos/livros` | Livros | Rota aninhada |
| `/dashboard` | Dashboard | Rota protegida (requer login) |
| `/login` | Login | Página de autenticação |
| `*` | NotFound | Página 404 para rotas não encontradas |

## 🔐 Sistema de Autenticação

O projeto inclui um sistema de autenticação simulado:

- **Credenciais de teste:**
  - Email: `admin@exemplo.com`
  - Senha: `123456`

- **Funcionalidades:**
  - Login/Logout
  - Proteção de rotas
  - Redirecionamento após login
  - Persistência no localStorage

## 🎨 Recursos Visuais

- **Design responsivo** - Funciona em desktop e mobile
- **Navbar interativa** - Links ativos destacados
- **Animações suaves** - Transições CSS
- **Feedback visual** - Estados hover e ativo
- **Tema moderno** - Gradientes e sombras

## 🚀 Como Executar

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Executar em modo desenvolvimento:**
   ```bash
   npm run dev
   ```

3. **Abrir no navegador:**
   - Acesse `http://localhost:5173`

## 📖 Guia de Estudo

### Para Iniciantes:
1. Comece explorando a página **Home** (`/`)
2. Navegue pelas diferentes seções usando os links
3. Observe como a URL muda sem recarregar a página
4. Teste o sistema de login/logout

### Para Estudo Avançado:
1. Examine o código em `App.jsx` para entender a configuração das rotas
2. Veja como `useParams` funciona em `Usuario.jsx`
3. Estude as rotas aninhadas em `Produtos.jsx` e seus filhos
4. Analise o `ProtectedRoute.jsx` para entender proteção de rotas

## 💡 Dicas Importantes

### Diferenças entre Link e NavLink:
- **Link:** Navegação simples
- **NavLink:** Adiciona classe 'active' automaticamente

### useNavigate vs Link:
- **Link:** Para navegação declarativa (JSX)
- **useNavigate:** Para navegação programática (funções)

### Rotas Aninhadas:
- Use `<Outlet />` no componente pai
- Rotas filhas são definidas dentro da rota pai
- Paths relativos não começam com "/"

### Rotas Protegidas:
- Verifique autenticação antes de renderizar
- Use `<Navigate />` para redirecionamentos
- Salve a localização original para voltar após login

## 🔧 Tecnologias Utilizadas

- **React** 19.1.1
- **React Router DOM** 6.x
- **Vite** - Build tool
- **CSS3** - Estilização
- **JavaScript ES6+**

## 📝 Comentários no Código

Todo o código está **extensivamente comentado** em português para facilitar o aprendizado. Cada conceito importante possui explicações detalhadas sobre:

- **O que faz** - Funcionalidade do código
- **Como funciona** - Explicação técnica
- **Quando usar** - Casos de uso apropriados
- **Dicas extras** - Boas práticas e observações

## 🎯 Objetivos Educacionais

Este projeto foi criado para:

1. **Demonstrar na prática** todos os conceitos do React Router
2. **Fornecer exemplos reais** de uso em aplicações
3. **Servir como referência** para estudos futuros
4. **Mostrar boas práticas** de organização e estrutura
5. **Facilitar o aprendizado** com comentários detalhados

---

**Desenvolvido para fins educacionais** 📚  
*Explore, modifique e aprenda!* 🚀
