// import Hero from './Components/Hero/Hero';

import './Homepage.css';

import Services from './Components/Services/Services';
import Projects from './Components/Projects/Projects';
import Clients from './Components/Clients/Clients';
import Faq from './Components/Faq/Faq';

function Homepage(){
    return(
        <>
            <main>
                {/* <Hero/> */}
                <Services/>
                <Projects/>
                <Clients/>
                <Faq/>
            </main>
        </>
    )
}

export default Homepage
