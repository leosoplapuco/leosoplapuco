// import { useState, useEffect } from 'react';

// import './Header.css';
// import './MenuButton.css';

// function Header() {
//     const [navbarData, setNavbarData] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     // const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
//     const [isMenuOpen, setIsMenuOpen] = useState(false);
//     const [activeMenuItem, setActiveMenuItem] = useState(null);
//     const [isDarkMode, setIsDarkMode] = useState(false);
//     const [isSubMenuViewOpen, setIsSubMenuViewOpen] = useState(false);

//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 setLoading(true);
//                 const response = await fetch('/assets/json/Header.json');

//                 if (!response.ok) {
//                     throw new Error('Error al cargar los datos');
//                 }

//                 const data = await response.json();
//                 setNavbarData(data);
//             } catch (err) {
//                 setError(err.message);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchData();
//     }, []);

//     useEffect(() => {
//         const savedTheme = localStorage.getItem('darkMode');
//         const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
//         const shouldBeDark = savedTheme !== null ? savedTheme === 'true' : prefersDark;

//         setIsDarkMode(shouldBeDark);

//         if (shouldBeDark) {
//             document.body.classList.add('dark-mode');
//         } else {
//             document.body.classList.remove('dark-mode');
//         }
//     }, []);

//     // const toggleSubMenu = () => {
//     //     setIsSubMenuOpen(!isSubMenuOpen);
//     // };

//     const toggleMenu = () => {
//         if (isMenuOpen) {
//             setIsMenuOpen(false);
//             setActiveMenuItem(null);
//             setIsSubMenuViewOpen(false);
//         } else {
//             setIsMenuOpen(true);
//             setIsSubMenuOpen(false);
//         }
//     };

//     const handleMenuItemClick = (itemId) => {
//         setActiveMenuItem(itemId);
//         setIsSubMenuViewOpen(true);
//     };

//     const handleBackClick = () => {
//         setIsSubMenuViewOpen(false);
//     };

//     const toggleTheme = () => {
//         const newDarkMode = !isDarkMode;
//         setIsDarkMode(newDarkMode);

//         if (newDarkMode) {
//             document.body.classList.add('dark-mode');
//         } else {
//             document.body.classList.remove('dark-mode');
//         }

//         localStorage.setItem('darkMode', newDarkMode.toString());
//     };

//     const getActiveMenuItem = () => {
//         if (!activeMenuItem || !navbarData) return null;
//         const menuData = navbarData.navbar[1].menu;
//         return menuData.find(item => item.id === activeMenuItem) || null;
//     };

//     if (loading) {
//         return (
//             <header>
//                 <div className='header'>
//                     <a className='header-logo' href='/'>
//                         <p className='header-logo-text'>leosoplapuco</p>
//                     </a>
//                     <p>Cargando...</p>
//                 </div>
//             </header>
//         );
//     }

//     if (error) {
//         return (
//             <header>
//                 <div className='header'>
//                     <a className='header-logo' href='/'>
//                         <p className='header-logo-text'>leosoplapuco</p>
//                     </a>
//                     <p>Error: {error}</p>
//                 </div>
//             </header>
//         );
//     }

//     // const centerData = navbarData.navbar[0].center;
//     const navData = navbarData.navbar[0].nav;
//     const menuData = navbarData.navbar[1].menu;
//     // const serviciosItem = centerData.find(item => item.lista);
//     // const portafolioItem = centerData.find(item => !item.lista);

//     const activeItem = getActiveMenuItem();
//     const activeSubMenu = activeItem?.['sub-menu'] || null;

//     const defaultImage = 'https://img.magnific.com/free-photo/rear-view-programmer-working-all-night-long_1098-18697.jpg?semt=ais_hybrid&w=740&q=80';
//     const imageSrc = activeItem?.image || defaultImage;
//     const imageAlt = activeItem?.['image-alt'] || 'Imagen por defecto';

//     return (
//         <header>
//             <div className='header'>
//                 <a className='header-logo' href='/'>
//                     <p className='header-logo-text'>leosoplapuco</p>
//                 </a>

//                 {/* <ul className='header-center'>
//                     {serviciosItem && (
//                         <li>
//                             <button type='button' className={`hc-button hc-button-1 ${isSubMenuOpen ? 'active' : ''}`} onClick={toggleSubMenu} >
//                                 <h2 className='text'>{serviciosItem.item}</h2>
//                                 <span className="material-symbols-outlined">keyboard_arrow_down</span>
//                             </button>

//                             <div className={`header-center-sub-menu-container ${isSubMenuOpen && !isMenuOpen ? 'active' : ''}`}>
//                                 <div className='header-center-sub-menu'>
//                                     {serviciosItem.lista.map((subItem) => (
//                                         <div key={subItem.id} className={`header-center-sub-menu-tag header-center-sub-menu-tag-${subItem.id}`}>
//                                             <div className='d-flex-center-left gap-20'>
//                                                 <span className="material-symbols-outlined">{subItem.titulo === 'Web' ? 'code' : 'cloud'}</span>
//                                                 <p className='header-center-sub-menu-tag-title'>{subItem.titulo}</p>
//                                             </div>

//                                             <ul>
//                                                 {subItem.lista.map((link, index) => (
//                                                     <li key={index}>
//                                                         <a href={link.link} className=''>
//                                                             <span className="material-symbols-outlined">arrow_right_alt</span>
//                                                             <p className='text'>{link.item}</p>
//                                                         </a>
//                                                     </li>
//                                                 ))}
//                                             </ul>
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>
//                         </li>
//                     )}

//                     {portafolioItem && (
//                         <li>
//                             <a href={portafolioItem.link} className='menu-link menu-link-6'>
//                                 <h2>{portafolioItem.item}</h2>
//                             </a>
//                         </li>
//                     )}
//                 </ul> */}

//                 {/* <div className='header-right'>
//                     <nav className='menu-container'>
//                         <ul className='menu'>
//                             {navData.map((item) => (
//                                 <li key={item.id}>
//                                     <a href={item['item-link']} className={`menu-link menu-link-${item.id}`}>
//                                         <h2>{item.item}</h2>
//                                     </a>
//                                 </li>
//                             ))}
//                         </ul>
//                     </nav>

//                     <button
//                         type='button'
//                         className={`menu-button ${isMenuOpen ? 'active' : ''}`}
//                         onClick={toggleMenu}
//                     >
//                         <div className='menu-button-bars'></div>
//                     </button>
//                 </div> */}

//                 <nav className='menu-container'> <ul className='menu'>
//                         {navData.map((item) => (
//                             <li key={item.id}>
//                                 <a href={item['item-link']} className={`menu-link menu-link-${item.id}`}>
//                                     <h2>{item.item}</h2>
//                                 </a>
//                             </li>
//                         ))}
//                     </ul>
//                 </nav>

//                 <button type='button' className={`menu-button ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
//                     <div className='menu-button-bars'></div>
//                 </button>

//                 <div className={`header-menu-content-container ${isMenuOpen ? 'active' : ''}`}>
//                     <div className='header-menu-content'>
//                         <div>
//                             <ul className='header-menu-content-list-left'>
//                                 {menuData.map((item) => (
//                                     <li key={item.id}>
//                                         {item['sub-menu'] ? (
//                                             <button type='button' className={`${activeMenuItem === item.id ? 'active' : ''}`} onClick={() => handleMenuItemClick(item.id)}>
//                                                 <p className='text'>{item.item}</p>
//                                                 <span className="material-symbols-outlined">arrow_right_alt</span>
//                                             </button>
//                                         ) : (
//                                             <a href={item.link} className=''>
//                                                 <p className='text'>{item.item}</p>
//                                             </a>
//                                         )}
//                                     </li>
//                                 ))}
//                             </ul>

//                             <button type='button' className={`theme-button ${isDarkMode ? 'active' : ''}`} onClick={toggleTheme}>
//                                 <p className='text'>{isDarkMode ? 'Tema claro' : 'Tema oscuro'}</p>
//                                 <div className='theme-button-dot'>
//                                     <span></span>
//                                 </div>
//                             </button>

//                             <div className='d-flex-column'>
//                                 <p className='text'>Desarrollo web y soluciones digitales.</p>
//                                 <p className='text'>Lima, Perú</p>
//                             </div>
//                         </div>

//                         <div className={`header-menu-content-list ${isSubMenuViewOpen ? 'active' : ''}`}>
//                             <button type='button' className='button-link button-link-4 header-menu-back-button' onClick={handleBackClick}>
//                                 <span className="material-symbols-outlined">arrow_back</span>
//                                 <p className='button-link-text'>Regresar</p>
//                             </button>

//                             {activeSubMenu ? (
//                                 <ul>
//                                     {activeSubMenu.map((subItem) => (
//                                         <li key={subItem.id}>
//                                             <a href={subItem.link} title=''>
//                                                 <span className="material-symbols-outlined p-icon">{subItem.icon}</span>

//                                                 <div className='d-flex-column gap-10'>
//                                                     <p className='mn-tg-title'>{subItem.item}</p>
//                                                     <p className='text'>{subItem.resume}</p>
//                                                 </div>

//                                                 <span className="material-symbols-outlined p-icon-float">arrow_right_alt</span>
//                                             </a>
//                                         </li>
//                                     ))}
//                                 </ul>
//                             ) : (
//                                 <p className='header-menu-content-list-empty text'>Selecciona una opción para ver más</p>
//                             )}
//                         </div>

//                         <div className='header-menu-content-images'>
//                             <img src={imageSrc} alt={imageAlt} onError={(e) => {
//                                     e.currentTarget.onerror = null;
//                                     e.currentTarget.src = defaultImage;
//                                 }}
//                             />
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </header>
//     );
// }

// export default Header;


import { useState, useEffect } from 'react';

import './Header.css';
import './MenuButton.css';

function Header() {
    const [navbarData, setNavbarData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeMenuItem, setActiveMenuItem] = useState(null);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isSubMenuViewOpen, setIsSubMenuViewOpen] = useState(false);

    // Cargar datos del menú
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                const response = await fetch('/assets/json/Header.json');

                if (!response.ok) {
                    throw new Error('Error al cargar los datos');
                }

                const data = await response.json();
                setNavbarData(data);

            } catch (err) {
                setError(err.message);

            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Configurar tema inicial
    useEffect(() => {
        const savedTheme = localStorage.getItem('darkMode');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        const shouldBeDark = savedTheme !== null
            ? savedTheme === 'true'
            : prefersDark;

        setIsDarkMode(shouldBeDark);

        document.body.classList.toggle('dark-mode', shouldBeDark);
    }, []);

    // Abrir y cerrar menú principal
    const toggleMenu = () => {
        if (isMenuOpen) {
            setIsMenuOpen(false);
            setActiveMenuItem(null);
            setIsSubMenuViewOpen(false);
        } else {
            setIsMenuOpen(true);
            setActiveMenuItem(null);
            setIsSubMenuViewOpen(false);
        }
    };

    // Seleccionar elemento del menú
    const handleMenuItemClick = (itemId) => {
        setActiveMenuItem(itemId);
        setIsSubMenuViewOpen(true);
    };

    // Regresar al menú principal
    const handleBackClick = () => {
        setIsSubMenuViewOpen(false);
    };

    // Cambiar tema
    const toggleTheme = () => {
        const newDarkMode = !isDarkMode;

        setIsDarkMode(newDarkMode);

        document.body.classList.toggle('dark-mode', newDarkMode);

        localStorage.setItem('darkMode', newDarkMode.toString());
    };

    // Obtener elemento activo
    const getActiveMenuItem = () => {
        if (!activeMenuItem || !navbarData) return null;

        const menuData = navbarData.navbar[1].menu;

        return menuData.find(item => item.id === activeMenuItem) || null;
    };

    // Estado de carga
    if (loading) {
        return (
            <header>
                <div className='header'>
                    <a className='header-logo' href='/'>
                        <p className='header-logo-text'>leosoplapuco</p>
                    </a>

                    <p>Cargando...</p>
                </div>
            </header>
        );
    }

    // Estado de error
    if (error) {
        return (
            <header>
                <div className='header'>
                    <a className='header-logo' href='/'>
                        <p className='header-logo-text'>leosoplapuco</p>
                    </a>

                    <p>Error: {error}</p>
                </div>
            </header>
        );
    }

    // Datos de navegación
    const navData = navbarData.navbar[0].nav;
    const menuData = navbarData.navbar[1].menu;

    const activeItem = getActiveMenuItem();
    const activeSubMenu = activeItem?.['sub-menu'] || null;

    // Imagen del submenú
    const defaultImage = 'https://img.magnific.com/free-photo/rear-view-programmer-working-all-night-long_1098-18697.jpg?semt=ais_hybrid&w=740&q=80';

    const imageSrc = activeItem?.image || defaultImage;
    const imageAlt = activeItem?.['image-alt'] || 'Imagen por defecto';

    return (
        <header>
            <div className='header'>

                {/* Logo */}
                <a className='header-logo' href='/'>
                    <p className='header-logo-text'>leosoplapuco</p>
                </a>

                {/* Navegación principal */}
                <nav className='menu-container'>
                    <ul className='menu'>
                        {navData.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={item['item-link']}
                                    className={`menu-link menu-link-${item.id}`}
                                >
                                    <h2>{item.item}</h2>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Botón del menú */}
                <button
                    type='button'
                    className={`menu-button ${isMenuOpen ? 'active' : ''}`}
                    onClick={toggleMenu}
                >
                    <div className='menu-button-bars'></div>
                </button>

                {/* Contenedor del menú */}
                <div className={`header-menu-content-container ${isMenuOpen ? 'active' : ''}`}>
                    <div className='header-menu-content'>

                        <div>
                            {/* Opciones principales */}
                            <ul className='header-menu-content-list-left'>
                                {menuData.map((item) => (
                                    <li key={item.id}>
                                        {item['sub-menu'] ? (
                                            <button
                                                type='button'
                                                className={`${activeMenuItem === item.id ? 'active' : ''}`}
                                                onClick={() => handleMenuItemClick(item.id)}
                                            >
                                                <p className='text'>{item.item}</p>

                                                <span className="material-symbols-outlined">
                                                    arrow_right_alt
                                                </span>
                                            </button>
                                        ) : (
                                            <a href={item.link}>
                                                <p className='text'>{item.item}</p>
                                            </a>
                                        )}
                                    </li>
                                ))}
                            </ul>

                            {/* Botón de tema */}
                            <button
                                type='button'
                                className={`theme-button ${isDarkMode ? 'active' : ''}`}
                                onClick={toggleTheme}
                            >
                                <p className='text'>
                                    {isDarkMode ? 'Tema claro' : 'Tema oscuro'}
                                </p>

                                <div className='theme-button-dot'>
                                    <span></span>
                                </div>
                            </button>

                            {/* Información */}
                            <div className='d-flex-column'>
                                <p className='text'>
                                    Desarrollo web y soluciones digitales.
                                </p>

                                <p className='text'>Lima, Perú</p>
                            </div>
                        </div>

                        {/* Submenú dinámico */}
                        <div className={`header-menu-content-list ${isSubMenuViewOpen ? 'active' : ''}`}>

                            <button
                                type='button'
                                className='button-link button-link-4 header-menu-back-button'
                                onClick={handleBackClick}
                            >
                                <span className="material-symbols-outlined">
                                    arrow_back
                                </span>

                                <p className='button-link-text'>Regresar</p>
                            </button>

                            {activeSubMenu ? (
                                <ul>
                                    {activeSubMenu.map((subItem) => (
                                        <li key={subItem.id}>
                                            <a href={subItem.link} title=''>
                                                <span className="material-symbols-outlined p-icon">
                                                    {subItem.icon}
                                                </span>

                                                <div className='d-flex-column gap-10'>
                                                    <p className='mn-tg-title'>
                                                        {subItem.item}
                                                    </p>

                                                    <p className='text'>
                                                        {subItem.resume}
                                                    </p>
                                                </div>

                                                <span className="material-symbols-outlined p-icon-float">
                                                    arrow_right_alt
                                                </span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className='header-menu-content-list-empty text'>
                                    Selecciona una opción para ver más
                                </p>
                            )}
                        </div>

                        {/* Imagen dinámica */}
                        <div className='header-menu-content-images'>
                            <img
                                src={imageSrc}
                                alt={imageAlt}
                                onError={(e) => {
                                    e.currentTarget.onerror = null;
                                    e.currentTarget.src = defaultImage;
                                }}
                            />
                        </div>

                    </div>
                </div>

            </div>
        </header>
    );
}

export default Header;
