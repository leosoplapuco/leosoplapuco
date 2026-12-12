import './Services.css';

function Services(){
    return(
        <section className='block-container'>
            <div className='block-content'>
                <div className='block-title-container'>
                    <h3 className='block-title'>Servicios</h3>
                </div>

                <div className="d-grid-1fr-2fr gap-20">
                    <div className="d-flex-column gap-10">
                        <p className="title-impact">¿Qué puedo hacer por ti?</p>

                        <p className="title">Soluciones web modernas, escalables y enfocadas en tus objetivos.</p>

                        <a href="/" className="button-link button-link-5 margin-right">
                            <p className="button-link-text">Conoce más</p>
                            <span class="material-symbols-outlined">arrow_outward</span>
                        </a>
                    </div>

                    <div className="d-grid-3-2-1 gap-20">
                        <div className="d-flex-column bg-component padding-20 gap-10">
                            <span class="material-symbols-outlined simple-super-icon">computer</span>
                            <p className="title">Sitios web</p>
                            <p className="text">Presencial profesional para tu marca o negocio</p>
                        </div>

                        <div className="d-flex-column bg-component padding-20 gap-10">
                            <span class="material-symbols-outlined simple-super-icon">app_registration</span>
                            <p className="title">Aplicaciones web</p>
                            <p className="text">Presencial profesional para tu marca o negocio</p>
                        </div>

                        <div className="d-flex-column bg-component padding-20 gap-10">
                            <span class="material-symbols-outlined simple-super-icon">leaderboard</span>
                            <p className="title">Optimización SEO</p>
                            <p className="text">Presencial profesional para tu marca o negocio</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Services;
