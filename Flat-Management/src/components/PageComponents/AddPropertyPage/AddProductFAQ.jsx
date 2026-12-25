import React from 'react';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

const AddProductFAQ = () => {
    return (
        <div>
            <h1 className='text-3xl font-bold mb-10 text-center'>Frequently Asked Questions</h1>
            <Accordion type="single" collapsible className="w-4/5 mx-auto mb-20">
                <AccordionItem value="item-1">
                    <AccordionTrigger>What are the benefits of adding my property?</AccordionTrigger>
                    <AccordionContent>
                        By adding your property to the Bproperty website, you’ll be able to rent or sell property online with the help of the biggest property marketplace in Bangladesh. Promote your property to thousands of verified property seekers and let Bproperty shoulder the responsibility of finding the right buyer/tenant.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                    <AccordionTrigger>Do I need to sign any agreements?</AccordionTrigger>
                    <AccordionContent>
                        No, you don’t need to sign an agreement to add your property to the website to rent or sell your flat, land or commercial property. However, you can sign an exclusive agreement with Bproperty to take advantage of Bproperty’s extensive marketing features & facilities.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                    <AccordionTrigger>What is the process of selling/renting my property?</AccordionTrigger>
                    <AccordionContent>
                        Once you have submitted your request to add a property to the Bproperty website, one of our representatives will contact you for information. After that, an executive will visit your site, take necessary photos/videos and publish your property on the website to attract buyers. You can also sign an agreement with Bproperty to take advantage of Bproperty’s extensive marketing features & facilities.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                    <AccordionTrigger>How long will it take to find buyers/tenants?</AccordionTrigger>
                    <AccordionContent>
                        As soon as your property is listed on the website, you’ll be able to reach thousands of potential buyers and tenants for your property. And if you decide to sign an exclusive agreement with Bproperty, your property will be directly marketed to property seekers whose requirements match your property.
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
};

export default AddProductFAQ;