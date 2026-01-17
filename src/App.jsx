import { Route, Routes, } from 'react-router-dom';
import Layout from '@/modules/common/components/Layout';
import Prompt from '@/modules/prompt';
import Login from '@/modules/login';
import Feed from '@/modules/feed';
import useUser from '@/hooks/useUser';
import constants from '@/constants';

function App() {
  const [user, setUser] = useUser();

  return (
    <Layout user={user} setUser={setUser}>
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
    </Layout>
  );
}

export default App
