import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CiClock2 } from "react-icons/ci";


const AddPropertyCard = () => {
    const [addPropertyData, setAddPropertyData] = useState([])
    useEffect(() => {
        fetch("addPropertyCardData.json")
            .then(res => res.json())
            .then(data => setAddPropertyData(data))
    }, [])
    // console.log(addPropertyData)
    return (
        <div className='w-4/5 mx-auto'>
            <div className='mb-10 text-center space-y-3'>
                <h1 className='font-semibold text-3xl'>Learn More About Property Selling</h1>
                <p className='text-slate-600 lg:w-1/2 mx-auto text-lg'>Read the articles to expand your knowledge about how to sell your flat quickly, find tenants, a seller’s journey and more</p>
            </div>
            <Link to={'#'} className=' grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10 mb-20'>
                {
                    addPropertyData.map((data, index) => <div className='shadow-md rounded-md shadow-slate-300 space-y-2 border-none' key={index}>
                        <img className='w-full h-52 rounded-t-md' src={data.image} alt="" />
                        <div className='p-5'>
                            <h1 className='text-2xl font-bold'>{data.title}</h1>
                            <p className='bg-slate-300 w-fit py-2 px-4 rounded-md mt-3 mb-5 font-semibold uppercase text-sm'>{data.trends}</p>
                            <p className='text-slate-500 text-sm tracking-wide leading-loose'>{data.longDescription}</p>
                            <div className='mt-4 flex justify-between items-center text-slate-500'>
                                <p>{data.date}</p>
                                <p className='flex items-center gap-2'>
                                    <span><CiClock2></CiClock2></span>
                                    <span>{data.readingTime}</span>
                                </p>
                            </div>
                        </div>
                    </div>)
                }
            </Link>
        </div>
    );
};

export default AddPropertyCard;