import React from 'react';

const BuyingPropertyComponent = ({ buyingGuideBgImg, children }) => {
    return (
        <div style={{ backgroundImage: `url(${buyingGuideBgImg})` }} className='bg-cover bg-center bg-no-repeat w-full h-screen flex justify-center items-center flex-col text-white font-bold capitalize relative'>
            <div className='bg-slate-800 w-full h-full absolute bg-opacity-90 -z-0'></div>

            {children}

        </div>);
};

export default BuyingPropertyComponent;