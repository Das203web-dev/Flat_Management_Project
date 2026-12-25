// import React, { useEffect, useRef } from 'react';

// const PropertyGuide = ({ bgImg, number, title, desc, propertyRefs }, ref) => {
//     // const indexRef = useRef([index])
//     const handleScroll = () => {
//         console.log("scroll triggered");
//     }
//     const handleWheel = () => {
//         console.log("wheel is trigger");
//     }
//     useEffect(() => {
//         window.addEventListener("scroll", handleScroll);
//         window.addEventListener("wheel", handleWheel);
//         return () => {
//             window.removeEventListener("scroll", handleScroll);
//             window.removeEventListener("wheel", handleWheel)
//         }
//     }, []);

//     useEffect(() => {
//         // Access the refs array from the propertyRefs prop and use it as needed
//         if (propertyRefs && propertyRefs.current.length > 0) {
//             console.log(propertyRefs.current[index]);
//         }
//     }, [propertyRefs])


//     console.log(propertyRefs);

//     return (
//         <section ref={ref} className='bg-cover bg-center bg-no-repeat h-full md:h-screen relative' style={{ backgroundImage: `url(${bgImg})` }}>
//             <div className='bg-slate-800 w-full h-full absolute bg-opacity-80 -z-0'></div>

//             {/* <div className='bg-cover bg-center bg-no-repeat h-full w-full py-20'> */}

//             <div className='w-4/5 mx-auto flex-col md:flex-row flex items-baseline justify-between md:gap-60 py-20 text-white'>
//                 <div className='text-[25vh] flex items-baseline z-10'>
//                     <p>{number}</p>
//                     <div className='w-10 h-10 rounded-full bg-white'></div>
//                 </div>
//                 <div className='h-full flex flex-col space-y-5 z-10'>
//                     <h1 className='text-[6vh] leading-tight font-medium'>{title}</h1>
//                     <p className='leading-relaxed tracking-wide'>{desc}
//                     </p>
//                 </div>
//             </div>

//             {/* </div> */}
//         </section>
//     );
// };

// export default PropertyGuide;

import React, { useEffect, useRef } from 'react';

const PropertyGuide = ({ bgImg, number, title, desc }) => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const handleWheelScroll = (event) => {
            event.preventDefault(); // Prevent default scrolling behavior
            // Check if deltaY is positive (scrolling down) or negative (scrolling up)
            const scrollDirection = event.deltaY > 0 ? 'down' : 'up';

            // Get the next or previous section to scroll to
            const nextSection = scrollDirection === 'down' ? sectionRef.current.nextElementSibling : sectionRef.current.previousElementSibling;

            // Scroll to the next or previous section smoothly
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
        <section ref={sectionRef} className='bg-cover bg-center bg-no-repeat h-full md:h-screen relative' style={{ backgroundImage: `url(${bgImg})` }}>
            <div className='bg-slate-800 w-full h-full absolute bg-opacity-80 -z-0'></div>
            <div className='w-4/5 mx-auto flex-col md:flex-row flex items-baseline justify-between md:gap-60 py-20 text-white'>
                <div className='text-[25vh] flex items-baseline z-10'>
                    <p>{number}</p>
                    <div className='w-10 h-10 rounded-full bg-white'></div>
                </div>
                <div className='h-full flex flex-col space-y-5 z-10'>
                    <h1 className='text-[6vh] leading-tight font-medium'>{title}</h1>
                    <p className='leading-relaxed tracking-wide'>{desc}</p>
                </div>
            </div>
        </section>
    );
};

export default PropertyGuide;


