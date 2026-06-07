import {Link} from 'react-router-dom';

const Navbar  = () => {
    return (
        <div>
        <Link to="/" className="home">Home </Link>
        <Link to="/Registration" className="registration"> Registration </Link>
        </div>
    );
}   
export default Navbar;