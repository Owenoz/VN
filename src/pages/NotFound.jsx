import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Button from '../components/common/Button';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="notfound-page">
      <div className="notfound-content">
        <div className="notfound-icon">404</div>
        <h1 className="notfound-title">Page Not Found</h1>
        <p className="notfound-message">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button size="lg" icon={<Home size={18} />}>
            Go to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
