import React from 'react';
import Logo from './images/logo.svg';
import { Link } from 'react-router-dom';
import { PageSelect } from './common';

export const Nav: React.FC<PageSelect> = (
    {selected, setSelected}: PageSelect
) => {

    const path = [
        ['Introduction', '/'],
        ['Glossary', '/glossary/'],
        ['1.Descriptive Statistics', '/descriptive/'],
        ['2.Inferential Statistics', '/inferential/'],
        ['3.Comparing Genres', '/comparative/'],
        ['4.Confidence Intervals', '/confidence/']];

    // Links don't reload the page, so close the collapsed mobile menu by hand.
    // Clicking the toggler keeps Bootstrap's collapse state in sync.
    const closeMenu = () => {
        const menu = document.getElementById('navbarSupportedContent');
        if (menu && menu.classList.contains('show')) {
            document.querySelector<HTMLButtonElement>(
                '#nav-global .navbar-toggler')?.click();
        }
    };

    const handleNavigate = (path: string) => {
        setSelected(path);
        closeMenu();
    };

    return (
        <>
            <nav id='nav-global'
                className='navbar navbar-expand-lg navbar-dark bg-dark'
                data-bs-theme='dark'>
                <div className='container-fluid'>
                    <Link to='/' className='navbar-brand'
                        onClick={() => handleNavigate('/')}
                    >
                        <img src={Logo} alt='Statify' height='80'
                            className='d-inline-block align-text-top
                                nav-logo'></img>
                    </Link>
                    <button className='navbar-toggler' type='button'
                        data-bs-toggle='collapse'
                        data-bs-target='#navbarSupportedContent'
                        aria-controls='navbarSupportedContent'
                        aria-expanded='false'
                        aria-label='Toggle navigation'>
                        <span className='navbar-toggler-icon'></span>
                    </button>
                    <div className='collapse navbar-collapse'
                        id='navbarSupportedContent'>
                        <ul className='navbar-nav me-auto mb-2 mb-lg-0'>
                            {path.map((item, key) => (
                                <li className='nav-item' key={key}>
                                    <Link to={item[1]}
                                        className='nav-link'
                                        aria-current={selected === item[1] ?
                                            'page' : undefined}
                                        onClick={() => handleNavigate(item[1])}
                                    >
                                        {selected === item[1] ?
                                            <strong>{item[0]}</strong> :
                                            item[0]}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </nav>
        </>);
};
