import React from 'react';
import img1 from '../../../assets/images/AddPropertyPAgeImage/howItWorksImage/howItWorks.jpg'
import img2 from '../../../assets/images/AddPropertyPAgeImage/howItWorksImage/howItWork2.jpg'
import img3 from '../../../assets/images/AddPropertyPAgeImage/howItWorksImage/howItWorks3.jpg'
import img4 from '../../../assets/images/AddPropertyPAgeImage/howItWorksImage/howItWorks4.jpg'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);


const HowItWorks = () => {
    // const images = [img1, img2, img3, img4];
    useGSAP(() => {
        gsap.from('.odd', {
            scrollTrigger: { trigger: '.odd', toggleActions: "restart none none none" },
            y: 100,
            duration: 2,
        });
        gsap.from('.even', {
            scrollTrigger: { trigger: '.even', toggleActions: "restart none none none" },
            x: 100,
            duration: 2
        })
    }, [])

    const howItWork = [
        {
            image: img1,
            desc: "Fill out the request form and submit your request of your property"
        },
        {
            image: img2,
            desc: "One of our representatives will contact you for further information"

        },
        {
            image: img3,
            desc: "An executive will visit your site to take photos/videos of your property"
        },
        {
            image: img4,
            desc: "We will publish your property on the website to attract buyers/tenants"
        }

    ]
    return (
        <div className='w-4/5 mx-auto space-y-10 text-center mb-20 relative'>
            <div className='space-y-5'>
                <h1 className='font-semibold text-3xl'>How It works</h1>
                <p className='text-slate-600 lg:w-1/2 mx-auto text-lg'>Real estate can be complicated on its own. But we are here to make your journey simple and easy.</p>
            </div>
            <div className={`grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-10`}>
                {
                    howItWork.map((data, index) =>
                        <div className={`${index % 2 === 0 ? "odd" : "even"}`} key={index}>
                            <img className='w-full h-60' src={data.image} alt="" />
                            <p className='mt-5 font-medium leading-relaxed tracking-wide'>{data.desc}</p>
                        </div>
                    )
                }
            </div>

        </div>
    );
};

export default HowItWorks;


// import React from 'react';
// import img1 from '../../../assets/images/AddPropertyPAgeImage/howItWorksImage/howItWorks.jpg';
// import img2 from '../../../assets/images/AddPropertyPAgeImage/howItWorksImage/howItWork2.jpg';
// import img3 from '../../../assets/images/AddPropertyPAgeImage/howItWorksImage/howItWorks3.jpg';
// import img4 from '../../../assets/images/AddPropertyPAgeImage/howItWorksImage/howItWorks4.jpg';

// const HowItWorks = () => {
//     const howItWork = [
//         {
//             image: img1,
//             desc: "Fill out the request form and submit your request of your property"
//         },
//         {
//             image: img2,
//             desc: "One of our representatives will contact you for further information"
//         },
//         {
//             image: img3,
//             desc: "An executive will visit your site to take photos/videos of your property"
//         },
//         {
//             image: img4,
//             desc: "We will publish your property on the website to attract buyers/tenants"
//         }
//     ];

//     return (
//         <div>
//             <h1>How It Works</h1>
//             <p>Real estate can be complicated on its own. But we are here to make your journey simple and easy.</p>
//             <div>
//                 {howItWork.map((data, index) => (
//                     <div key={index}>
//                         <img className='w-40' src={data.image} alt={`Step ${index + 1}`} />
//                         <p>{data.desc}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };



// export default HowItWorks;
