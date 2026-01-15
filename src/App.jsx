import { Route, Routes, } from 'react-router-dom';
import useUser from '@/hooks/useUser';
import Prompt from '@/modules/prompt';
import Login from '@/modules/login';
import Feed from '@/modules/feed';
import constants from '@/constants';

function App() {
  const [user, setUser] = useUser();

  return (
    <div className='app'>
      <Routes>
        <Route
          path={constants.URLS.LOGIN}
          element={<Login handleLogin={setUser} />}
        />
        <Route
          path={constants.URLS.FEED}
          element={<Feed user={user} />}
        />
        <Route
          path={constants.URLS.HOME}
          element={<Prompt user={user} />}
        />
      </Routes>
    </div>
  );
}

export default App
