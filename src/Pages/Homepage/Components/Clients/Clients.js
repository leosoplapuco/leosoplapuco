import './Clients.css';

function Clients(){
    return(
        <div className="block-container">
            <div className="block-content">
                <div className='block-title-container'>
                    <h3 className='block-title'>Clientes</h3>
                </div>

                <div className="d-grid-1fr-2fr gap-20">
                    <div className="d-flex-column gap-10">
                        <p className="title-impact">Confían en mi trabajo</p>

                        <p className="title">Las conversiones superaron el 150%</p>

                        <a href="/" className="button-link button-link-5 margin-right">
                            <p className="button-link-text">Ver más resultados</p>
                            <span class="material-symbols-outlined">arrow_outward</span>
                        </a>
                    </div>

                    <ul className="d-flex-center-between gap-20">
                        <li className="d-flex-center-center">
                            <a href="/">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThDeAxlYJIqL0zYQdiyOmP42r4SNALQ09zBwyRYXCPTxAu6bxsinwFTJbd&s=10" alt=""/>
                            </a>
                        </li>

                        <li className="d-flex-center-center">
                            <a href="/">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThDeAxlYJIqL0zYQdiyOmP42r4SNALQ09zBwyRYXCPTxAu6bxsinwFTJbd&s=10" alt=""/>
                            </a>
                        </li>

                        <li className="d-flex-center-center">
                            <a href="/">
                                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThDeAxlYJIqL0zYQdiyOmP42r4SNALQ09zBwyRYXCPTxAu6bxsinwFTJbd&s=10" alt=""/>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Clients;
