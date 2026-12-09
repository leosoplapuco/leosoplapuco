import Hero from './Components/Hero/Hero';

import './Homepage.css';

import Services from './Components/Services/Services';
import Projects from './Components/Projects/Projects';

function Homepage(){
    return(
        <>
            <main>
                <Hero/>
                <Services/>
                <Projects/>
            </main>
        </>
    )
}

export default Homepage
