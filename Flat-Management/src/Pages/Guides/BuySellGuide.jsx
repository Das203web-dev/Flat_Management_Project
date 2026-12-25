import React from 'react';
import buySellBannerImg from '../../assets/images/bgImage/dhaka8.jpg'
import { Link } from 'react-router-dom';
import DynamicTitle from '@/components/shared_components/DynamicTitle';

const BuySellGuide = () => {
    return (
        <div className='relative'>
            <DynamicTitle title={'Buy Sell Guide'}></DynamicTitle>
            <div className='bg-cover bg-center bg-no-repeat w-full h-screen relative' style={{ backgroundImage: `url(${buySellBannerImg})` }}>
                <div className='bg-black h-full w-full absolute bg-opacity-30'></div>
            </div>
            <div className='text-center space-y-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white'>
                <h1 className='shadowText md:text-6xl text-3xl'>Embism Real Estate Solutions</h1>
                <h3 className='shadowText md:text-3xl text-xl'>What are you interested in?</h3>
                <div className='flex gap-5 justify-center items-center'>
                    <Link to={'/buyers_guide'} className='uppercase px-6 py-3 rounded-md shadowText bg-[#6633ff] hover:bg-[#6633ffa7] transition-all duration-1000 font-medium md:text-lg text-sm'>buying a property</Link>
                    <Link to={'/seller_guide'} className='uppercase px-6 py-3 shadowText  rounded-md bg-[#6633ff] hover:bg-[#6633ffa7] transition-all duration-1000 font-medium md:text-lg text-sm'>selling a property</Link>
                </div>
            </div>
        </div>
    );
};

export default BuySellGuide;