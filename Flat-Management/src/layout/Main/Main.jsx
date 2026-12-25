import RootFooter from '@/Root/RooFooter/RootFooter';
import RootNavbar from '@/Root/RootNavbar/RootNavbar';
import GoTopBtn from '@/components/shared_components/GoTopBtn';
import React from 'react';
import { Outlet } from 'react-router-dom';

const Main = () => {
    return (
        <div>
            <RootNavbar></RootNavbar>
            <Outlet></Outlet>
            <GoTopBtn></GoTopBtn>
            <RootFooter></RootFooter>
        </div>
    );
};

export default Main;