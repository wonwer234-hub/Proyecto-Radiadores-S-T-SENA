import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ iniciarSesion }) {
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const enviar = (e) => {
    e.preventDefault();
    if (iniciarSesion(usuario, clave)) {
      navigate('/admin');
    } else {
      setError('Usuario o contraseña incorrectos.');
    }
  };

  return (
    <section className="pagina">
      <h2 className="titulo-pagina">Acceso administrador</h2>

      <form className="formulario login-caja" onSubmit={enviar}>
        <input
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          required
        />
        <button type="submit" className="boton-comprar">Entrar</button>
        {error && <p className="error-form">{error}</p>}
      </form>
    </section>
  );
}

export default Login;