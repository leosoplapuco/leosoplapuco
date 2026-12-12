import Cursor from '../GeneralComponents/Cursor/Cursor';
import Header from '../GeneralComponents/Header/Header';
import Footer from '../GeneralComponents/Footer/Footer';

const Layout = ({ children }) => {
    return(
        <>
            <Cursor />

            <Header />

            {children}

            <Footer />
        </>
    );
};

export default Layout;
