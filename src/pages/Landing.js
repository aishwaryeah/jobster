import main from '../assets/images/main.svg';
import Wrapper from '../assets/wrappers/LandingPage';
import {Logo} from '../components';
import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <Wrapper>
            <nav>
                <Logo/>
            </nav>
            <div className='container page'>
                {/*info*/}
                <div>
                    <div className='info'></div>
                    <h1>job <span>tracking</span> app</h1>
                    <p>Normcore etsy blue bottle next level, edison bulb vinyl unicorn vibecession lo-fi live-edge. Wolf whatever williamsburg marxism. Taxidermy activated charcoal roof party austin pour-over same tumblr 90's chambray yes plz.</p>
                    <Link to='/register' className='btn btn-hero'>Login/Register</Link>
                </div>
                <img src={main} alt='job hunt' className='img main-img' />
            </div>
        </Wrapper>
    )
}

export default Landing;