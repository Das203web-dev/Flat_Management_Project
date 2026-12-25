import React from 'react';
import s1 from '../../assets/images/sellpageImg/s1.jpg';
import s2 from '../../assets/images/sellpageImg/s2.jpg';
import s3 from '../../assets/images/sellpageImg/s3.jpg';
import s4 from '../../assets/images/sellpageImg/b5.jpg';
import s5 from '../../assets/images/sellpageImg/s6.jpg';
import s6 from '../../assets/images/sellpageImg/b7.jpg'
import DynamicTitle from '@/components/shared_components/DynamicTitle';
import BuyingPropertyComponent from '@/components/PageComponents/GuidesPage/BuyingPropertyGuide/BuyingPropertyComponent';

const SellGuide = () => {
    return (
        <div>
            <DynamicTitle title={"Seller Guide"}></DynamicTitle>
            <BuyingPropertyComponent buyingGuideBgImg={s1}>
                <div className='z-10 text-center tracking-wider'>
                    <h1 className='text-[15vh] font-medium font-white'>Sellers Guide</h1>
                    <p className='text-[3vh] font-medium'>Search thousands of listings for your dream place</p>
                </div>
            </BuyingPropertyComponent>
        </div>
    );
};

export default SellGuide;