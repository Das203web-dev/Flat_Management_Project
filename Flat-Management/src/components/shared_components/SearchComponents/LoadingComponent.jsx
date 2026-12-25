import React from 'react';
import loadingImg from '../../../assets/images/Favicon1.png'

const LoadingComponent = () => {
    return (
        <div className='flex justify-center items-center w-screen h-screen animate-out'>

            <h2 className='loading-text' data-text="Loading...">Loading...</h2>
        </div>
    );
};

export default LoadingComponent;