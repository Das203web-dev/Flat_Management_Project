
import { useEffect, useState } from "react";
import CustomSelect from "@/components/shared_components/SearchComponents/CustomSelect";
import { FaLocationDot } from "react-icons/fa6";
import DynamicTitle from '@/components/shared_components/DynamicTitle';
import BannerSlide from '@/components/PageComponents/HomePage/BannerSlide';
import bgImg from '../../assets/images/bgImage/dhaka3.jpeg';
import { HomeTabs } from "@/components/PageComponents/HomePage/HomeTabs";
import './Home.css'
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { splitText } from "@/states/splitFnc";
// import { SplitText } from "gsap/all";
// import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP);
// gsap.registerPlugin(SplitText)





const Home = () => {
    const [openSelect, setOpenSelect] = useState(null);
    const [flatLocation, setFlatLocations] = useState({});
    const bedsCount = [];
    // const [splitedText, setSpilitedText] = useState([])
    // const textDemo = 'Search properties for sale and for rent in Bangladesh'

    for (let i = 1; i <= 10; i++) {
        bedsCount.push(i)
    }


    // console.log(splitText(textDemo), 'line 38');

    useEffect(() => {
        fetch('flatData.json')
            .then(res => res.json())
            .then(data => {
                setFlatLocations(data)
            })
    }, []);
    // var split = new splitText();


    useGSAP(() => {
        const chars = document.querySelectorAll('.char');
        gsap.from(chars, {
            duration: 1,
            opacity: 0,
            y: 20,
            stagger: 0.05,
            ease: "Power1.easeIn",
        });
    }, []);


    const handleToggle = (index) => {
        setOpenSelect(openSelect === index ? null : index);
    };

    const handleClickOutSide = () => {
        if (openSelect !== null) {
            setOpenSelect(null)
        }
    }

    useEffect(() => {
        document.addEventListener('click', handleClickOutSide);
        return () => {
            document.removeEventListener('click', handleClickOutSide)
        }
    }, [openSelect])


    let flatStatus = [];
    flatLocation.locations?.map(flat => {
        if (!flat.status) {
            return
        }
        else {
            if (!flatStatus.includes(flat.status)) {
                flatStatus.push(flat.status)
            }
        }
    })

    console.log(flatLocation);

    return (
        <div onClick={handleClickOutSide}>
            <DynamicTitle title={"Home"} />
            {/* home background image section  */}
            <div style={{ backgroundImage: `url(${bgImg})` }} className='w-full h-[600px] bg-center bg-cover bg-no-repeat relative top-0 -z-10'>
                <div className="h-full bg-black bg-opacity-25 w-full"></div>

                <div className='rounded-md p-5 md:w-4/5 xl:w-3/6 lg:w-4/5 mx-auto absolute md:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-auto space-y-10 hidden md:block' onClick={(e) => e.stopPropagation()}>
                    <div>
                        <p className='font-bold drop-shadow-3xl shadow-2xl text-3xl text-center text-white shadowText'>
                            {splitText('Search properties for sale and for rent in Bangladesh')}
                        </p>
                    </div>
                    <div className='bg-black bg-opacity-50 rounded-md p-5 w-full'>
                        <div className='relative w-full grid grid-cols-4 gap-5'>
                            <CustomSelect
                                stateText={'Rent'}
                                tabTextOne={'Buy'}
                                tabTextTwo={'Rent'}
                                isOpen={openSelect === 1}
                                onToggle={() => handleToggle(1)}
                                firstTabContent={
                                    <>
                                        <h1 className="font-semibold mt-2">Completion Status</h1>
                                        <div className="flex flex-wrap gap-3 w-full">
                                            <button className="px-2 py-1 bg-transparent rounded-md border border-[#6633ff]">All</button>
                                            {
                                                flatStatus.map((flats, index) => <button key={index} className="capitalize px-2 py-1 bg-transparent rounded-md border border-[#6633ff]">{flats}</button>)
                                            }
                                        </div>
                                    </>
                                }>

                            </CustomSelect>
                            <div className='col-span-2 w-full relative'>
                                <FaLocationDot className='absolute text-xl text-[#6633ff] top-1/2 right-5 -translate-y-1/2' />
                                <input type="text" className='px-5 w-full py-3 rounded-md focus:outline-none' />
                            </div>
                            <CustomSelect
                                stateText={'Residential'}
                                tabTextOne={'Residential'}
                                tabTextTwo={'Commercial'}
                                isOpen={openSelect === 2}
                                onToggle={() => handleToggle(2)}

                            ></CustomSelect>
                            <CustomSelect
                                stateText={'Beds'}
                                tabTextOne={'Beds'}
                                tabTextTwo={'Baths'}
                                isOpen={openSelect === 3}
                                onToggle={() => handleToggle(3)}
                                firstTabContent={
                                    <div className="flex flex-wrap gap-3 my-2 w-full justify-center items-center">
                                        {
                                            bedsCount.map((bedNumber, index) => <button className="hover:bg-[#6633ff] hover:text-white border border-[#6633ff] rounded-full  w-8 h-8" key={index}>{bedNumber}</button>)
                                        }
                                    </div>
                                }
                                secondTabContent={
                                    <div className="flex flex-wrap gap-3 my-2 w-full justify-center items-center">
                                        {
                                            bedsCount.map((bedNumber, index) => <button className="hover:bg-[#6633ff] hover:text-white border border-[#6633ff] rounded-md  w-8 h-8" key={index}>{bedNumber}</button>)
                                        }
                                    </div>
                                }
                            ></CustomSelect>
                            <CustomSelect stateText={'Beds'} tabTextOne={'Beds'} tabTextTwo={'Baths'} isOpen={openSelect === 4} onToggle={() => handleToggle(4)} />
                            <CustomSelect stateText={'Beds'} tabTextOne={'Beds'} tabTextTwo={'Baths'} isOpen={openSelect === 5} onToggle={() => handleToggle(5)} />
                            <button className='px-5 py-3 hover:bg-[#6633ffe1] bg-[#6633ff] w-full rounded-md font-semibold text-xl text-white'>Find</button>
                        </div>
                        <button className='text-white mt-2 text-right w-full'>Reset Search</button>
                    </div>
                </div>
            </div>
            {/* home page banner section search option  */}




            {/* banner slides section  */}
            <BannerSlide />

            {/* tab section  */}
            <HomeTabs data={flatLocation}></HomeTabs>
        </div>
    );
};

export default Home;
