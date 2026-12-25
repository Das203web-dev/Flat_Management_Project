// import React, { useEffect, useRef } from 'react';
// import buyingGuideBannerImg from '../../../../assets/images/bgImage/pillar.jpg'
// import DynamicTitle from '@/components/shared_components/DynamicTitle';
// import BuyingPropertyComponent from './BuyingPropertyComponent';
// import PropertyGuide from './PropertyGuide';
// import firstBg from '../../../../assets/images/buyingPageImg/b1.jpg'
// import secondBg from '../../../../assets/images/buyingPageImg/b2.jpg'
// import thirdBg from '../../../../assets/images/buyingPageImg/b3.jpg'
// import fourthBg from '../../../../assets/images/buyingPageImg/b4.jpg'
// import fifthBg from '../../../../assets/images/buyingPageImg/b5.jpg'
// import sixthBg from '../../../../assets/images/buyingPageImg/b6.jpg'
// import seventhBg from '../../../../assets/images/buyingPageImg/b7.jpg'
// import eighthBg from '../../../../assets/images/buyingPageImg/s8.jpg'
// // import './BuyingPage.css';

// const ByuingPropertyGuide = () => {
//     // const propertyRefs = useRef([])

//     const propertyData = [
//         { bgImg: firstBg, number: '1', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
//         { bgImg: secondBg, number: '2', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
//         { bgImg: thirdBg, number: '3', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
//         { bgImg: fourthBg, number: '4', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
//         { bgImg: fifthBg, number: '5', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
//         { bgImg: sixthBg, number: '6', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
//         { bgImg: seventhBg, number: '7', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
//         { bgImg: eighthBg, number: '8', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
//     ];

//     // useEffect(() => {
//     //     if (propertyRefs.current.length > 0) {
//     //         propertyRefs.current.forEach(ref => {
//     //             console.log(ref);
//     //         });
//     //     }
//     // }, []);


//     return (
//         <section>
//             <div className='bg-slate-900 w-full h-full absolute bg-opacity-90 -z-0'></div>
//             <DynamicTitle title={'Buyers Guide'} />

//             <BuyingPropertyComponent buyingGuideBgImg={buyingGuideBannerImg}>
//                 <div className='z-10 text-center tracking-wider'>
//                     <h1 className='text-[15vh] font-medium font-white'>Buyers Guide</h1>
//                     <p className='text-[3vh] font-medium'>Search thousands of listings for your dream place</p>
//                 </div>
//             </BuyingPropertyComponent>
//             {propertyData.map((data, index) => (
//                 <PropertyGuide
//                     key={index}
//                     index={index}
//                     // ref={el => propertyRef.current[index] = el}
//                     bgImg={data.bgImg}
//                     number={data.number}
//                     title={data.title}
//                     desc={data.desc}
//                 // propertyRefs={propertyRefs}
//                 />
//             ))}
//         </section>
//     );
// };

// export default ByuingPropertyGuide;

import React, { useEffect, useRef } from 'react';
import buyingGuideBannerImg from '../../../../assets/images/bgImage/pillar.jpg';
import DynamicTitle from '@/components/shared_components/DynamicTitle';
import BuyingPropertyComponent from './BuyingPropertyComponent';
import PropertyGuide from './PropertyGuide';
import firstBg from '../../../../assets/images/buyingPageImg/b1.jpg';
import secondBg from '../../../../assets/images/buyingPageImg/b2.jpg';
import thirdBg from '../../../../assets/images/buyingPageImg/b3.jpg';
import fourthBg from '../../../../assets/images/buyingPageImg/b4.jpg';
import fifthBg from '../../../../assets/images/buyingPageImg/b5.jpg';
import sixthBg from '../../../../assets/images/buyingPageImg/b6.jpg';
import seventhBg from '../../../../assets/images/buyingPageImg/b7.jpg';
import eighthBg from '../../../../assets/images/buyingPageImg/s8.jpg';

const ByuingPropertyGuide = () => {
    const sectionRefs = useRef([]);
    const propertyData = [
        { bgImg: firstBg, number: '1', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
        { bgImg: secondBg, number: '2', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
        { bgImg: thirdBg, number: '3', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
        { bgImg: fourthBg, number: '4', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
        { bgImg: fifthBg, number: '5', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
        { bgImg: sixthBg, number: '6', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
        { bgImg: seventhBg, number: '7', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
        { bgImg: eighthBg, number: '8', title: 'Find your desired property on Bproperty.com', desc: 'Log onto bproperty.com to find your desired property...' },
    ];

    useEffect(() => {
        const handleWheelScroll = (event) => {
            event.preventDefault(); // Prevent default scrolling behavior
            const scrollDirection = event.deltaY > 0 ? 'down' : 'up'; // Check scroll direction

            // Find the index of the next or previous section
            const currentIndex = sectionRefs.current.findIndex(ref => ref && ref.getBoundingClientRect().top >= 0);
            const nextIndex = scrollDirection === 'down' ? Math.min(currentIndex + 1, sectionRefs.current.length - 1) : Math.max(currentIndex - 1, 0);

            // Scroll to the next or previous section smoothly
            if (sectionRefs.current[nextIndex]) {
                sectionRefs.current[nextIndex].scrollIntoView({ behavior: 'smooth' });
            }
        };

        // Add event listener for mouse wheel scroll
        window.addEventListener('wheel', handleWheelScroll);

        return () => {
            // Remove event listener when component unmounts
            window.removeEventListener('wheel', handleWheelScroll);
        };
    }, []);

    return (
        <section>
            <div className='bg-slate-900 w-full h-full absolute bg-opacity-90 -z-0'></div>
            <DynamicTitle title={'Buyers Guide'} />
            <BuyingPropertyComponent buyingGuideBgImg={buyingGuideBannerImg}>
                <div className='z-10 text-center tracking-wider'>
                    <h1 className='text-[15vh] font-medium font-white'>Buyers Guide</h1>
                    <p className='text-[3vh] font-medium'>Search thousands of listings for your dream place</p>
                </div>
            </BuyingPropertyComponent>
            {propertyData.map((data, index) => (
                <PropertyGuide
                    key={index}
                    ref={el => sectionRefs.current[index] = el}
                    bgImg={data.bgImg}
                    number={data.number}
                    title={data.title}
                    desc={data.desc}
                />
            ))}
        </section>
    );
};

export default ByuingPropertyGuide;

