import Button from '@/modules/common/components/Button';
import Notification from '@/modules/common/components/Notification';
import useLoginForm from '@/modules/login/hooks/useLoginForm';

const LoginForm = ({ handleLogin }) => {
  const {
    login,
    errors,
    credentials,
    updateCredentials,
  } = useLoginForm(handleLogin);

  return (
    <form onSubmit={login}>
      <Notification messages={errors} />
      <div>
        <label htmlFor='username'>username:</label>
        <input
          id='username'
          type='text'
          onChange={updateCredentials}
          value={credentials.username}
        />
      </div>
      <div>
        <label htmlFor='password'>password:</label>
        <input
          id='password'
          type='password'
          onChange={updateCredentials}
          value={credentials.password}
        />
      </div>
      <Button type='submit'>Login</Button>
    </form>
  );
};

export default LoginForm;
