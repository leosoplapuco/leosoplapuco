function Projects(){
    return(
        <section className='block-container'>
            <div className='block-content'>
                <div className='block-title-container'>
                    <h3 className='block-title'>Proyectos</h3>
                </div>

                <div className="d-grid-1fr-2fr gap-20">
                    <div className="d-flex-column gap-10">
                        <p className="title-impact">Trabajos recientes</p>

                        <p className="title">Algunos de los proyectos que he desarrollado.</p>

                        <a href="/" className="button-link button-link-5 margin-right">
                            <p className="button-link-text">Ver todos</p>
                            <span class="material-symbols-outlined">arrow_outward</span>
                        </a>
                    </div>

                    <div className="d-grid-3-2-1 gap-20">
                        <a href="/" className="d-flex-column gap-10">
                            <img className="d-flex w-100 object-fit" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdS0e3esvhso8COLSu0_ZSSePNUeH6kJtbB7YDN6QVSFSnnu9tO5LrEjkt&s=10" alt="" />
                            <div className="d-flex-column">
                                <p className="title">Grúas Ememca</p>
                                <p className="text">Sitio web corporativo</p>
                            </div>
                        </a>

                        <a href="/" className="d-flex-column gap-10">
                            <img className="d-flex w-100 object-fit" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdS0e3esvhso8COLSu0_ZSSePNUeH6kJtbB7YDN6QVSFSnnu9tO5LrEjkt&s=10" alt="" />
                            <div className="d-flex-column">
                                <p className="title">Grúas Ememca</p>
                                <p className="text">Sitio web corporativo</p>
                            </div>
                        </a>

                        <a href="/" className="d-flex-column gap-10">
                            <img className="d-flex w-100 object-fit" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdS0e3esvhso8COLSu0_ZSSePNUeH6kJtbB7YDN6QVSFSnnu9tO5LrEjkt&s=10" alt="" />
                            <div className="d-flex-column">
                                <p className="title">Grúas Ememca</p>
                                <p className="text">Sitio web corporativo</p>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Projects;
