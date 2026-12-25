import React, { useState, useEffect } from 'react';
import { Button } from "../ui/button";
import { IoIosArrowUp } from "react-icons/io";

const GoTopBtn = () => {
    const [isVisible, setIsVisible] = useState(false);

    const handleGoTopBtn = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const toggleVisibility = () => {
        if (window.scrollY > 150) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => {
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

    return (
        <Button
            onClick={handleGoTopBtn}
            className={`fixed z-50 bottom-3 md:bottom-5 right-3 md:right-5 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            variant="destructive"
            size="icon"
        >
            <IoIosArrowUp className="w-6 h-6 text-white" />
        </Button>
    );
};

export default GoTopBtn;
