import React from 'react'
import Nav from './Nav'
import navItems from '../../data/navItems'
import Hero from './Hero'

const Header = () => {
    return (
        <>
            <Nav navItems={navItems} />
            <Hero />
        </>
    )
}

export default Header
