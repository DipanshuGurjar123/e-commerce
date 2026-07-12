import React from 'react'
import { Link } from 'react-router'

const Header = () => {
    return (
        <header className='pb-5 pt-5'>
            <nav className='flex gap-14 list-none justify-between '>
                <p className='pt-2 pl-4'>E-commerce</p>
                <div className='flex gap-20 pt-2 pr-10'>
                    <Link to="/"><li>Home</li></Link>
                    <Link to="category"><li>Category</li></Link>
                </div>

            </nav>
        </header>
    )
}

export default Header
