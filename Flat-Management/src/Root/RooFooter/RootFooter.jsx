// import { Select, SelectContent, SelectGroup, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { SelectItem } from '@radix-ui/react-select';
// import React, { useEffect, useState } from 'react';
// import { FaFacebook, FaInstagram, FaPinterestP, FaXTwitter, FaYoutube } from 'react-icons/fa6';
// import { Link } from 'react-router-dom';
// const RootFooter = () => {
//     const [countries, setCountries] = useState([]);
//     useEffect(() => {
//         fetch("https://restcountries.com/v3.1/all")
//             .then(res => res.json())
//             .then(data => setCountries(data))
//     }, [])
//     const date = new Date();
//     const year = date.getFullYear()
//     console.log(countries)
//     return (
//         <div className='bg-[#6633ff] relative'>
//             <div className='flex justify-between text-white lg:w-4/5 mx-auto py-10'>
//                 <div className='flex gap-5 flex-col'>
//                     <nav className='flex uppercase items-center gap-2 font-semibold'>
//                         <Link className='flex items-center gap-1 justify-center px-2 border-white border-r-2 ' to={'about_us'}> <span>About Us</span></Link>
//                         <Link className='flex items-center gap-1 justify-center px-2 border-white border-r-2' to={'about_us'}>Contact Us</Link>
//                         <Link className='flex items-center gap-1 justify-center px-2 border-white border-r-2' to={'about_us'}>Careers</Link>
//                         <Link to={'about_us'}>Terms & privacy policy</Link>
//                     </nav>
//                     <div className='flex gap-2 items-center font-semibold'>
//                         <p className='text-xl'>Country : </p>
//                         <select className='w-auto bg-transparent px-3 py-1 text-black focus:outline-none border-none' defaultValue={'Faridpur'} name="" id="">
//                             {
//                                 countries.map((country, index) => {
//                                     <option key={index} value={country.continents}>{country.name?.common}</option>
//                                 })
//                             }
//                         </select>
//                     </div>

//                 </div>
//                 <div className='flex gap-5 text-3xl'>
//                     <Link className='group cursor-pointer hover:bg-clip-text bg-gradient-to-r from-red to-bl bg-transparent-300 text-white hover:text-[#6633ff] w-fit rounded-full h-auto transition-colors duration-300' to={'#'}>
//                         <FaFacebook className='group-hover:text-blue-200' />
//                     </Link>
//                     <Link className='group cursor-pointer hover:bg-clip-text bg-gradient-to-r from-red to-bl bg-transparent-300 text-white w-fit rounded-full h-auto transition-colors duration-300' to={"#"}>
//                         <FaXTwitter className='group-hover:text-blue-200'></FaXTwitter>
//                     </Link>
//                     <Link
//                         className='group cursor-pointer bg-clip-text text-white w-fit rounded-full h-auto transition-colors duration-300'
//                         to={'#'}
//                     >
//                         <FaPinterestP
//                             className='group-hover:text-blue-200'

//                         />
//                     </Link>
//                     <Link to={'#'} className='group cursor-pointer hover:bg-clip-text bg-gradient-to-r from-red to-bl bg-transparent-300 text-white hover:text-[#6633ff] w-fit rounded-full h-auto transition-colors duration-300'>
//                         <FaInstagram className='group-hover:text-blue-200'></FaInstagram>
//                     </Link>
//                     <Link className='group cursor-pointer hover:bg-clip-text bg-gradient-to-r from-red to-bl bg-transparent-300 text-white hover:text-[#6633ff] w-fit rounded-full h-auto transition-colors duration-300' to={'#'}>
//                         <FaYoutube className='group-hover:text-blue-200'></FaYoutube>
//                     </Link>
//                 </div>
//             </div>
//             <p className='text-white font-medium lg:w-4/5 mx-auto py-5'>&copy; 2021 - {year} Embism.com</p>
//         </div>
//     );
// };

// export default RootFooter;


// import { useEffect, useState } from 'react';
// import { FaFacebook, FaInstagram, FaPinterestP, FaXTwitter, FaYoutube } from 'react-icons/fa6';
// import { Link } from 'react-router-dom';


// import { IoMdArrowDropdown, IoMdArrowDropup } from 'react-icons/io';


// const RootFooter = () => {
//     const [countries, setCountries] = useState([]);
//     const [selectedCountry, setSelectedCountry] = useState('');
//     const [open, setOpen] = useState(false)



//     useEffect(() => {
//         const fetchCountries = async () => {
//             try {
//                 const response = await fetch("country.json");
//                 const data = await response.json();
//                 setCountries(data);
//             } catch (error) {
//                 console.error('Error fetching country data:', error);
//             }
//         };

//         fetchCountries();
//     }, []);


//     console.log(countries)
//     console.log(selectedCountry)

//     const date = new Date();
//     const year = date.getFullYear();
//     const handleSetCountry = (countryName) => {
//         const country = countries.find(country => country.name === countryName)
//         setSelectedCountry(country)
//     }


//     return (
//         <div className='bg-[#6633ff] relative'>
//             <div className='flex justify-between text-white lg:w-4/5 mx-auto py-10'>
//                 <div className='flex gap-5 flex-col'>
//                     <nav className='flex uppercase items-center gap-2 font-semibold'>
//                         <Link className='flex items-center gap-1 justify-center px-2 border-white border-r-2' to={'about_us'}> <span>About Us</span></Link>
//                         <Link className='flex items-center gap-1 justify-center px-2 border-white border-r-2' to={'about_us'}>Contact Us</Link>
//                         <Link className='flex items-center gap-1 justify-center px-2 border-white border-r-2' to={'about_us'}>Careers</Link>
//                         <Link to={'about_us'}>Terms & privacy policy</Link>
//                     </nav>
//                     <div className='flex items-center gap-3'>
//                         <p>Country :</p>
//                         <div onClick={() => setOpen(!open)} className={`w-fit gap-2 flex items-center justify-between relative h-10 text-white px-2`}>
//                             <div className={`${open ? "block bg-white shadow shadow-black text-black p-3 rounded-md h-40 overflow-y-auto absolute bottom-10 w-40 left-1/2 space-y-2" : "hidden"}`}>
//                                 {
//                                     countries.map((country, index) => <div className='text-black cursor-pointer flex items-center gap-2 w-full' key={index} onClick={() => handleSetCountry(country.name)}>
//                                         <img className='w-6 h-4' src={country.flag} alt="" />
//                                         <p>{country.name}</p>

//                                     </div>)
//                                 }
//                             </div>
//                             <div className='flex justify-between items-center gap-2'>
//                                 <img className='w-6 h-4' src={selectedCountry.flag} alt="" />
//                                 <p>{selectedCountry.name}</p>
//                             </div>
//                             {open ? <IoMdArrowDropup className='text-2xl'></IoMdArrowDropup> : <IoMdArrowDropdown className='text-2xl'></IoMdArrowDropdown>}
//                         </div>
//                     </div>

//                 </div>
//                 <div className='flex gap-5 text-3xl'>
//                     <Link className='group cursor-pointer hover:bg-clip-text bg-gradient-to-r from-red to-bl bg-transparent-300 text-white hover:text-[#6633ff] w-fit rounded-full h-auto transition-colors duration-300' to={'#'}>
//                         <FaFacebook className='group-hover:text-blue-200' />
//                     </Link>
//                     <Link className='group cursor-pointer hover:bg-clip-text bg-gradient-to-r from-red to-bl bg-transparent-300 text-white w-fit rounded-full h-auto transition-colors duration-300' to={"#"}>
//                         <FaXTwitter className='group-hover:text-blue-200' />
//                     </Link>
//                     <Link
//                         className='group cursor-pointer bg-clip-text text-white w-fit rounded-full h-auto transition-colors duration-300'
//                         to={'#'}
//                     >
//                         <FaPinterestP className='group-hover:text-blue-200' />
//                     </Link>
//                     <Link to={'#'} className='group cursor-pointer hover:bg-clip-text bg-gradient-to-r from-red to-bl bg-transparent-300 text-white hover:text-[#6633ff] w-fit rounded-full h-auto transition-colors duration-300'>
//                         <FaInstagram className='group-hover:text-blue-200' />
//                     </Link>
//                     <Link className='group cursor-pointer hover:bg-clip-text bg-gradient-to-r from-red to-bl bg-transparent-300 text-white hover:text-[#6633ff] w-fit rounded-full h-auto transition-colors duration-300' to={'#'}>
//                         <FaYoutube className='group-hover:text-blue-200' />
//                     </Link>
//                 </div>
//             </div>
//             <p className='text-white font-medium lg:w-4/5 mx-auto py-5'>&copy; 2021 - {year} Embism.com</p>
//         </div>
//     );
// };

// export default RootFooter;


import { useEffect, useState } from 'react';
import { FaFacebook, FaInstagram, FaPinterestP, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { IoMdArrowDropdown, IoMdArrowDropup } from 'react-icons/io';
import './RootFooter.css'

const RootFooter = () => {
    const [countries, setCountries] = useState([]);
    const [selectedCountry, setSelectedCountry] = useState({
        name: "Bangladesh",
        flag: "../src/assets/images/flags/Flag_of_Bangladesh.svg.png" // Set the correct path to the default country's flag
    });
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const response = await fetch("country.json");
                const data = await response.json();
                setCountries(data);
            } catch (error) {
                console.error('Error fetching country data:', error);
            }
        };

        fetchCountries();
    }, []);

    // console.log(countries);
    // console.log(selectedCountry);

    const date = new Date();
    const year = date.getFullYear();
    const handleSetCountry = (countryName) => {
        const country = countries.find(country => country.name === countryName);
        setSelectedCountry(country);
    };

    return (
        <div className='bg-gray-950 relative py-5'>
            <div className='flex justify-between text-white lg:w-4/5 mx-auto py-10 px-5 lg:px-0'>
                <div className='flex gap-5 flex-col'>
                    <nav className='md:flex md:flex-wrap hidden uppercase items-center font-medium text-nowrap tracking-wider text-lg leading-relaxed w-full gap-2'>
                        <Link className='flex items-center gap-1 justify-center pr-2 border-white border-r-2' to={'about_us'}> <span>About Us</span></Link>
                        <Link className='flex items-center gap-1 justify-center pr-2 border-white border-r-2' to={'about_us'}>Contact Us</Link>
                        <Link className='flex items-center gap-1 justify-center pr-2 border-white border-r-2' to={'about_us'}>Careers</Link>
                        <Link to={'about_us'}>Terms & privacy policy</Link>
                    </nav>
                    <div className='md:flex items-center gap-3 hidden text-lg'>
                        <p className='text-xl'>Country :</p>
                        <div onClick={() => setOpen(!open)} className={`w-fit gap-2 flex items-center justify-between relative h-10 text-white px-2`}>
                            <div className={`${open ? "block bg-white shadow shadow-black text-black p-3 rounded-md h-fit overflow-y-auto absolute bottom-10 w-48 left-1/2 scrollbar-hide" : "hidden"}`}>
                                <div className="space-y-1 ">
                                    {
                                        countries.map((country, index) => (
                                            <Link to={'#'} className='cursor-pointer flex items-center gap-2 p-1 w-full hover:text-white rounded-md hover:bg-[#6633ff] text-lg
                                            ' key={index} onClick={() => handleSetCountry(country.name)}>
                                                <img className='w-6 h-4' src={country.flag} alt="" />
                                                <p>{country.name}</p>
                                            </Link>
                                        ))
                                    }
                                </div>
                            </div>
                            <div className='flex justify-between items-center gap-2'>
                                <img className='w-6 h-4' src={selectedCountry?.flag} alt="" />
                                <p>{selectedCountry?.name}</p>
                            </div>
                            {open ? <IoMdArrowDropup className='text-2xl cursor-pointer'></IoMdArrowDropup> : <IoMdArrowDropdown className='text-2xl cursor-pointer'></IoMdArrowDropdown>}
                        </div>
                    </div>
                </div>
                <div className='flex justify-center md:justify-end w-full gap-5 text-3xl'>
                    <Link className='group cursor-pointer hover:bg-clip-text bg-gradient-to-r from-red to-bl bg-transparent-300 text-white hover:text-[#6633ff] w-fit rounded-full h-auto transition-colors duration-300' to={'#'}>
                        <FaFacebook className='group-hover:text-blue-200' />
                    </Link>
                    <Link className='group cursor-pointer hover:bg-clip-text bg-gradient-to-r from-red to-bl bg-transparent-300 text-white w-fit rounded-full h-auto transition-colors duration-300' to={"#"}>
                        <FaXTwitter className='group-hover:text-blue-200' />
                    </Link>
                    <Link className='group cursor-pointer bg-clip-text text-white w-fit rounded-full h-auto transition-colors duration-300' to={'#'}>
                        <FaPinterestP className='group-hover:text-blue-200' />
                    </Link>
                    <Link to={'#'} className='group cursor-pointer hover:bg-clip-text bg-gradient-to-r from-red to-bl bg-transparent-300 text-white hover:text-[#6633ff] w-fit rounded-full h-auto transition-colors duration-300'>
                        <FaInstagram className='group-hover:text-blue-200' />
                    </Link>
                    <Link className='group cursor-pointer hover:bg-clip-text bg-gradient-to-r from-red to-bl bg-transparent-300 text-white hover:text-[#6633ff] w-fit rounded-full h-auto transition-colors duration-300' to={'#'}>
                        <FaYoutube className='group-hover:text-blue-200' />
                    </Link>
                </div>
            </div>
            <p className='text-white font-medium text-center md:text-left lg:w-4/5 px-5 lg:px-0 mx-auto'>&copy; 2021 - {year} Embism.com</p>
        </div>
    );
};

export default RootFooter;
