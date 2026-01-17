import Header from '@/modules/common/components/Header';

const Layout = ({ user, setUser, children, }) => {
  return (
    <div>
      <Header userState={{user, setUser}}/>
      <main>
        {children}
      </main>
    </div>
  );
};

export default Layout;
