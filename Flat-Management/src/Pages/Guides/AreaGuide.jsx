import DynamicTitle from '@/components/shared_components/DynamicTitle';
import React, { useEffect, useState } from 'react';
import areaPageBannerImg from '../../assets/images/AddPropertyPAgeImage/365706.jpg';
import { Link, NavLink } from 'react-router-dom';

const AreaGuide = () => {
    const [countryData, setCountryData] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [displayData, setDisplayData] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);

    const dataToDisplay = 6;
    const pageCount = Math.ceil(displayData.length / dataToDisplay);

    useEffect(() => {
        fetch('flatData.json')
            .then(res => res.json())
            .then(data => {
                setCountryData(data.locations);
                setDisplayData(data.locations); // Initialize displayData with all data
            });
    }, []);

    const handleSearch = (e) => {
        setSearchText(e.target.value);
        const filteredCities = countryData.filter(data =>
            data.city.toLowerCase().includes(e.target.value.toLowerCase())
        );
        setDisplayData(filteredCities);
        setCurrentPage(1); // Reset to the first page on search
    };

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     const filteredCities = countryData.filter(data =>
    //         data.city.toLowerCase().includes(searchText.toLowerCase())
    //     );
    //     setDisplayData(filteredCities);
    //     setCurrentPage(1); // Reset to the first page on submit
    // };

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    const indexOfLastData = currentPage * dataToDisplay;
    const indexOfFirstData = indexOfLastData - dataToDisplay;
    const currentData = displayData.slice(indexOfFirstData, indexOfLastData);

    return (
        <div>
            <DynamicTitle title={'Area Guide'} />
            <div
                className='bg-cover bg-center bg-no-repeat w-full h-[500px] relative'
                style={{ backgroundImage: `url(${areaPageBannerImg})` }}
            >
                <div className='absolute top-1/2 left-1/2 w-full px-5 md:p-0 -translate-x-1/2 md:w-1/3 -translate-y-1/2 flex gap-5 flex-col'>
                    <h1 className='text-4xl text-center font-semibold text-white shadowText'>
                        Discover Bangladesh
                    </h1>
                    <form className='flex gap-2 bg-black bg-opacity-80 rounded-md p-5 w-full'>
                        <input
                            onChange={handleSearch}
                            className='w-full focus:outline-none border-none bg-white bg-opacity-80 mx-auto px-3 py-2 rounded-md'
                            type='search'
                            name='search'
                            id=''
                            value={searchText}
                            placeholder='Enter a Location'
                        />
                        {/* <input className='px-3 py-2 rounded-md bg-[#6633ff]' type='submit' value='Search' /> */}
                    </form>
                </div>
            </div>
            <div className='w-4/5 mx-auto my-20'>
                <h1 className='font-bold text-5xl mb-10 capitalize border-0 border-b-2 w-fit border-b-black'>
                    {searchText || "All Locations"}
                </h1>
                <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5'>
                    {currentData.length > 0 ? (
                        currentData.map((cityData, index) => (
                            <Link to={'#'} key={index} className='border p-4 rounded-md shadow-md space-y-5'>
                                <img className='w-full rounded-md' src={cityData.photo} alt="" />
                                <p className='font-medium text-2xl text-center'>{cityData.location}</p>
                                {/* Add other relevant properties here */}
                            </Link>
                        ))
                    ) : (
                        <p className='text-center mt-5'>No results found for "{searchText}"</p>
                    )}
                </div>
                {pageCount > 1 && (
                    <div className='flex justify-center mt-10'>
                        {Array.from({ length: pageCount }, (_, index) => (
                            <button
                                key={index}
                                onClick={() => handlePageChange(index + 1)}
                                className={`mx-1 px-3 py-1 rounded-md ${currentPage === index + 1 ? 'bg-[#6633ff] text-white' : 'bg-gray-200'}`}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AreaGuide;
