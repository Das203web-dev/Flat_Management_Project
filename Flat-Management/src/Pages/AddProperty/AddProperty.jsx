import DynamicTitle from '@/components/shared_components/DynamicTitle';
import React from 'react';
import topImg from '../../assets/images/AddPropertyPAgeImage/blob.svg'
import AddPropertyBanner from '@/components/PageComponents/AddPropertyPage/AddPropertyBanner';
import HowItWorks from '@/components/PageComponents/AddPropertyPage/HowItWorks';
import CustomerExperience from '@/components/PageComponents/AddPropertyPage/CustomerExperience';
import StandAloneCompo from '@/components/PageComponents/AddPropertyPage/StandAloneCompo';
import AddProductFAQ from '@/components/PageComponents/AddPropertyPage/AddProductFAQ';
import AddPropertyCard from '@/components/PageComponents/AddPropertyPage/AddPropertyCard';
const AddProperty = () => {
    return (
        <div>
            <DynamicTitle title={'Add Property'}></DynamicTitle>
            <AddPropertyBanner></AddPropertyBanner>
            <HowItWorks></HowItWorks>
            <CustomerExperience></CustomerExperience>
            <AddProductFAQ></AddProductFAQ>
            <AddPropertyCard></AddPropertyCard>
            <StandAloneCompo></StandAloneCompo>
        </div >
    );
};

export default AddProperty;