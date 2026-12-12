import './Faq.css';

function Faq(){
    return(
        <div className="block-container">
            <div className="block-content">
                <div className='block-title-container'>
                    <h3 className='block-title'>FAQ's</h3>
                </div>

                <div className="d-grid-1fr-2fr gap-20">
                    <div className="d-flex-column gap-10">
                        <p className="title-impact">Preguntas frecuentes</p>

                        <p className="title">Resuelve tus dudas de manera sencilla</p>
                    </div>

                    <div className="hp-faq-container">
                        <ul className="hp-faq-content">
                            <li className="hp-faq-tag hp-faq-tag-1 active">
                                <div className="hp-faq-tag-title">
                                    <p className="title">¿Cuánto tiempo toma desarrollar un sitio web?</p>

                                    <span className="material-symbols-outlined">keyboard_arrow_down</span>
                                </div>

                                <div className="hp-faq-tag-content">
                                    <p className="text">texto de relleno - parrafo 1</p>
                                    <p className="text">texto de relleno - parrafo 2</p>
                                    <p className="text">texto de relleno - parrafo 3</p>
                                </div>
                            </li>

                            <li className="hp-faq-tag hp-faq-tag-2">
                                <div className="hp-faq-tag-title">
                                    <p className="title">¿Cuánto tiempo toma desarrollar un sitio web?</p>

                                    <span className="material-symbols-outlined">keyboard_arrow_down</span>
                                </div>

                                <div className="hp-faq-tag-content">
                                    <p className="text">texto de relleno - parrafo 1</p>
                                    <p className="text">texto de relleno - parrafo 2</p>
                                    <p className="text">texto de relleno - parrafo 3</p>
                                </div>
                            </li>

                            <li className="hp-faq-tag hp-faq-tag-3">
                                <div className="hp-faq-tag-title">
                                    <p className="title">¿Cuánto tiempo toma desarrollar un sitio web?</p>

                                    <span className="material-symbols-outlined">keyboard_arrow_down</span>
                                </div>

                                <div className="hp-faq-tag-content">
                                    <p className="text">texto de relleno - parrafo 1</p>
                                    <p className="text">texto de relleno - parrafo 2</p>
                                    <p className="text">texto de relleno - parrafo 3</p>
                                </div>
                            </li>

                            <li className="hp-faq-tag hp-faq-tag-4">
                                <div className="hp-faq-tag-title">
                                    <p className="title">¿Cuánto tiempo toma desarrollar un sitio web?</p>

                                    <span className="material-symbols-outlined">keyboard_arrow_down</span>
                                </div>

                                <div className="hp-faq-tag-content">
                                    <p className="text">texto de relleno - parrafo 1</p>
                                    <p className="text">texto de relleno - parrafo 2</p>
                                    <p className="text">texto de relleno - parrafo 3</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Faq;
