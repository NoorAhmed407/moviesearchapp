import React, { memo } from 'react';
import { Link } from 'react-router';

interface HeaderProps {}

const Header: React.FC<HeaderProps> = ({}) => {
  return (
    <div className='w-full bg-red-400 shadow-md py-4 px-8'>
        <div className='flex items-center justify-between'>
            <h1 className='text-3xl font-bold text-white'>Listing App</h1>
            <nav>
                <ul className='flex space-x-6'>
                    <li><Link to="/" className='text-white hover:text-gray-800'>Search</Link></li>
                    <li><Link to="/favorites" className='text-white hover:text-gray-800'>Favorites</Link></li>
                </ul>
            </nav>
        </div>
    </div>
  );
}

export default memo(Header);