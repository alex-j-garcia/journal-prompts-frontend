import LoginForm from '@/modules/login/components/LoginForm';

const Login = ({ handleLogin }) => {
  return (
    <div>
      <h2>Login</h2>
      <LoginForm handleLogin={handleLogin} />
    </div>
  );
};

export default Login;
