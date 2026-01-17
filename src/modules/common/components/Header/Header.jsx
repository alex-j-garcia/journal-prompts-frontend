import Navigation from '@/modules/common/components/Navigation';
import Button from '@/modules/common/components/Button';

const Header = ({ userState, children }) => {
  const { user, setUser } = userState;
  
  return (
    <header>
      <h1>📖 Journal Prompts</h1>
        <Navigation user={user} />
        {user ? <Button onClick={() => setUser(null)}>Logout</Button> : ''}
      {children}
    </header>
  );
};

export default Header;
