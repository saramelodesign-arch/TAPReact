import { useState } from 'react';
import '../components/Login.css';
import { useNavigate } from 'react-router-dom';

export default function RegisterPage() {
  const [passwordsAreNotEqual, setPasswordsNotEqual] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    if (data.password !== data.confirmPassword) {
      setPasswordsNotEqual(true);
      return;
    }

    setPasswordsNotEqual(false);

    const user = {
      email: data.email,
      password: data.password,
      firstName: data['first-name'],
      lastName: data['last-name'],
      role: data.role,
      termsAccepted: data.terms === 'on',
    };

    try {
      const response = await fetch('http://localhost:3000/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
      });

      if (!response.ok) {
        throw new Error('Erro no registo');
      }

      navigate('/', {
        state: { message: 'Utilizador registado com sucesso!' },
      });
    } catch (error) {
      alert('Erro ao registar utilizador');
    }
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <form onSubmit={handleSubmit} className="login-form">
          <h2>Bem-vindo(a)</h2>
          <p>
           Só precisamos de alguns dados para começar 🚀
          </p>

          <div className="login-control">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" name="email" required />
          </div>

          <div className="login-control">
            <label htmlFor="password">Palavra-passe</label>
            <input id="password" type="password" name="password" required />
          </div>

          <div className="login-control">
            <label htmlFor="confirm-password">Confirmar palavra-passe</label>
            <input
              id="confirm-password"
              type="password"
              name="confirmPassword"
              required
            />
          </div>

          {passwordsAreNotEqual && (
            <p style={{ color: '#ff8080', fontSize: '0.85rem' }}>
              Atenção: as passwords não coincidem.
            </p>
          )}

          <hr />

          <div className="login-control">
            <label htmlFor="first-name">Nome</label>
            <input
              id="first-name"
              type="text"
              name="first-name"
              required
            />
          </div>

          <div className="login-control">
            <label htmlFor="last-name">Sobrenome</label>
            <input
              id="last-name"
              type="text"
              name="last-name"
              required
            />
          </div>

          <div className="login-control">
            <label htmlFor="role">Qual é o teu perfil?</label>
            <select id="role" name="role" required>
              <option value="student">Estudante</option>
              <option value="teacher">Formador(a)</option>
              <option value="employee">Colaborador(a)</option>
              <option value="founder">Fundador(a)</option>
              <option value="other">Outro</option>
            </select>
          </div>

          <div className="login-control">
            <label>
              <input
                type="checkbox"
                name="terms"
                required
                style={{ marginRight: '0.5rem' }}
              />
              Concordo com os termos e condições
            </label>
          </div>

          <div className="login-actions">
            <button type="submit" className="button">
              Criar conta
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
