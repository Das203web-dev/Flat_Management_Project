import React from 'react';
import addPropertyBannerImg from '../../../assets/images/AddPropertyPAgeImage/add_property_banner.jpg';
import { splitText } from '@/states/splitFnc';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';


const AddPropertyBanner = () => {
    const text = 'Rent or Sell Property Online';
    const textSplit = text.split('');
    let clutter = []
    console.log(textSplit, 'linec 11');
    const ans = textSplit.forEach(function (e) {
        let nclutter = ` <span className="charss">${e}</span> `;
        clutter.push(nclutter)
    });

    useGSAP(() => {
        gsap.from('.para', {
            x: -100,
            duration: 1,
        });
        gsap.from('.para2', {
            x: 100,
            duration: 1
        })
    }, [])
    return (
        <div style={{ backgroundImage: `url(${addPropertyBannerImg})` }} className='bg-cover bg-center bg-no-repeat w-full md:h-[550px] h-[800px] mb-20 relative'>
            <div className='bg-[#f5f5f5] h-full w-full bg-opacity-80 relative'>
            </div>
            <div className='flex justify-between md:flex-row flex-col items-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 mx-auto gap-14'>
                <div className='w-full space-y-5 para'>
                    <h1 className='text-[42px] font-medium tracking-wide leading-tight'>
                        {splitText(text)}
                    </h1>
                    <p className='tracking-wide leading-relaxed text-lg md:w-[76%]'>Looking to sell property online or are you in search of tenants?
                        Do it with ease with the largest real estate marketplace in
                        Bangladesh. Start your journey now!</p>
                    <button className='bg-[#6633ff] px-5 py-2.5 rounded-md hover:bg-transparent border border-[#6633ff] text-white font-medium text-lg transition-colors duration-500 delay-100 hover:text-[#6633ff]'>Get Started</button>
                </div>
                <div className='w-full rounded-md para2'>
                    <iframe className='rounded-md' width="100%" height="300" src="https://www.youtube.com/embed/DyxxZ_WgBFw?si=kboiRVRFQTG2IQpg" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                </div>
            </div>
        </div>
    );
};

export default AddPropertyBanner;