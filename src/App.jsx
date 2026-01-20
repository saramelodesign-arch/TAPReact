// Importamos o ficheiro de estilos CSS para aplicar ao componente App
import './App.css'

// Importamos funções da biblioteca react-router-dom para criar e fornecer rotas
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// Importamos os componentes das páginas da aplicação
import HomePage from './pages/HomePage'         // Página inicial
import Contacts from './pages/Contacts'         // Página de contactos
import About from './pages/About'               // Página "Sobre"
import Subjects from './pages/Subjects'         // Página de matérias
import RootLayout from './components/Layouts/RootLayout' // Layout principal da aplicação
import ErrorPage from './pages/ErrorPage'       // Página de erro (ex: rota não encontrada)
import Courses from './pages/Courses'           // Página de cursos
import Course from './pages/Course'             // Página de curso individual (com parâmetro)
import ShoppingPage from './pages/ShoppingPage' // Página da lista de compras
import ChristmasGifts from './pages/ChristmasGifts' // Página das Prendas de Natal
import AvailablePlaces from './pages/PlacesIndex'
import StarWarsPeople from './pages/StarWarsPeople'
import RegisterPage from './pages/RegisterPage';
import { AuthProvider } from './contexts/AuthContext'
import Login from './pages/LoginPage';
import RouteForStudents from './protectedRoutes/RouteForStudents';



// Criamos o sistema de rotas da aplicação
const router = createBrowserRouter([
  {
    path: '/', // Rota principal
    element: <RootLayout />, // Layout base que inclui cabeçalho, navegação e rodapé
    errorElement: <ErrorPage />, // Página que aparece em caso de erro ou rota inexistente
    children: [
      { index: true, element: <HomePage /> },
      { path: 'contacts', element: <Contacts /> },
      { path: 'about', element: <About /> },
      { path: 'subjects', element: <Subjects /> },

      {
        path: 'courses',
        element: <RouteForStudents element={<Courses />} />
      },

      { path: 'course/:course_name', element: <Course /> },
      { path: 'shoppingpage', element: <ShoppingPage /> },
      { path: 'giftlist', element: <ChristmasGifts /> },
      { path: 'places', element: <AvailablePlaces /> },
      { path: 'starwarspeople', element: <StarWarsPeople /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'login', element: <Login /> },
    ]
  }
]);

// Definimos o componente principal da aplicação
function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

// Exportamos o componente App como exportação padrão
export default App;