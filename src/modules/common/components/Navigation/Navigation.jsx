import { Link } from 'react-router-dom'; 
import constants from '@/constants';

const Navigation = ({ user }) => {
  const linksToDisplay = user
    ? links.filter((link) => link.text !== 'login')
    : links;

  return (    
    <nav>
      <ul>
        {linksToDisplay.map((link) => (
          <li key={link.text}>
            <Link to={link.href}>{link.text}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

const links = [
  {
    href: constants.URLS.HOME,
    text: 'home',
  },
  {
    href: constants.URLS.FEED,
    text: 'global feed',
  },
  {
    href: constants.URLS.LOGIN,
    text: 'login',
  },
];

export default Navigation;
