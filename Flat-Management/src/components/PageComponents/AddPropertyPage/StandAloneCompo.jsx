import React from 'react';
import { FaPhone } from 'react-icons/fa6';

const StandAloneCompo = () => {
    return (
        <div className='w-4/5 mx-auto p-10 rounded-md flex md:flex-row flex-col gap-5 justify-center items-center bg-gradient-to-r from-[#eae7e76d] to-[#6633ff3b] mb-20'>
            <div className='space-y-5 w-full'>
                <h1 className='text-3xl font-semibold'>Interested to learn more?</h1>
                <p>Contact us today to learn more about how you can rent or sell property online quickly and easily.</p>
            </div>
            <div className='w-full flex gap-2 justify-end items-center text-2xl font-medium '>
                <p><FaPhone className='text-right text-xl'></FaPhone></p>
                <p>01765768212</p>
            </div>
        </div>
    );
};

export default StandAloneCompo;