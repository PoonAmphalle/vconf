import {Link} from 'react-router-dom';

const Navbar  = () => {
    return (
        <div>
        <Link to="/" className="home">Home </Link>
        <Link to="/Registration" className="registration"> Registration </Link>
        <Link to="/Sign-On" className="sign-on"> Sign On </Link>
        </div>
    );
}   
export default Navbar;