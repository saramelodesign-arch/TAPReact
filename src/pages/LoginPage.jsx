import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import Login from '../components/Login';
import { AuthContext } from '../contexts/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    const success = await login(data);

    if (success) {
      navigate('/', {
        state: { message: 'Login efectuado com sucesso!' },
      });
    } else {
      alert('Erro de login');
    }
  }

  return <Login onSubmit={handleSubmit} />;
}
