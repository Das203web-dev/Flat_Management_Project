import React from 'react';

const ErrorMessage = ({ errorMessage }) => {
    return (
        <div className='absolute -left-[132px] top-1/2 -translate-y-1/2 text-white w-fit text-nowrap flex items-center'>
            <div className='relative'>
                <p className='bg-red-600 p-1 z-10'>{errorMessage}</p>
                <div className='w-4 h-4 bg-red-600 rotate-45 absolute -right-[5px] top-1/2 -translate-y-1/2 -z-10'></div>
            </div>
        </div>
    );
};

export default ErrorMessage;