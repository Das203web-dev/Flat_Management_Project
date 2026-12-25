import React from 'react';

const CustomerExperience = () => {
    const review = [];
    for (let i = 1; i <= 6; i++) {
        review.push(i)
    }
    // console.log(review);
    return (
        <div className='w-4/5 mx-auto text-center space-y-10 mb-20'>
            <div className='space-y-5'>
                <h1 className='font-semibold text-3xl'>Customer Experience</h1>
                <p className='text-slate-600 lg:w-1/2 mx-auto text-lg'>There is no greater benchmark for success than customer satisfaction. Over the years, we’ve built a culture of service.</p>
            </div>
            <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5'>
                {review.map(rev => (<iframe key={rev} className='rounded-md' width="100%" height="240" src="https://www.youtube.com/embed/Djbg_ry-CrA?si=tDIr75bM-Zv2TAe6" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>))}
            </div>
        </div>
    );
};

export default CustomerExperience;