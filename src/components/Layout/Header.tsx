import React from 'react'
import Nav from './Nav'
import navItems from '../../data/navItems'
import Hero from './Hero'
import { useLocation } from 'react-router-dom'

const Header = () => {
    const location = useLocation();
    const showHero = location.pathname === "/";


    return (
        <>
            <Nav navItems={navItems} />
            {showHero && <Hero />}

        </>
    )
}

export default Header
