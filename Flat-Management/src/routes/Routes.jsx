// import {
//     createBrowserRouter,
// } from "react-router-dom";
// import Main from "../layout/Main/Main";
// import { lazy } from "react";
// import SellGuide from "@/Pages/Guides/SellGuide";
// import TransitionComponent from "@/components/TransitionComponent";
// // import TransitionContext from "@/states/TransitionProvider";
// // import TransitionComponent from "@/components/Transition";

// const Home = lazy(() => import('../Pages/Home/Home'))
// const AddProperty = lazy(() => import('@/Pages/AddProperty/AddProperty'));
// const AreaGuide = lazy(() => import("@/Pages/Guides/AreaGuide"));
// const BuySellGuide = lazy(() => import('@/Pages/Guides/BuySellGuide'));
// const LoanCalculator = lazy(() => import("@/Pages/Guides/LoanCalculator"));
// const ByuingPropertyGuide = lazy(() => import("@/components/PageComponents/GuidesPage/BuyingPropertyGuide/ByuingPropertyGuide"))

// export const router = createBrowserRouter([
//     {
//         path: "/",
//         element: <Main></Main>,
//         children: [
//             {
//                 path: "/",
//                 element: <TransitionComponent><Home></Home></TransitionComponent>

//             },
//             {
//                 path: "add_property",
//                 element: <AddProperty></AddProperty>
//             },
//             {
//                 path: "area_guide",
//                 element: <AreaGuide></AreaGuide>
//             },
//             {
//                 path: "buy_sell_guide",
//                 element: <BuySellGuide></BuySellGuide>
//             },
//             {
//                 path: "loan_calculator",
//                 element: <LoanCalculator></LoanCalculator>
//             },
//             {
//                 path: "buyers_guide",
//                 element: <ByuingPropertyGuide></ByuingPropertyGuide>
//             },
//             {
//                 path: "seller_guide",
//                 element: <SellGuide></SellGuide>
//             }

//         ]
//     }
// ]);



import { createBrowserRouter } from "react-router-dom";
import Main from "../layout/Main/Main";
import { lazy } from "react";
import SellGuide from "@/Pages/Guides/SellGuide";
import TransitionComponent from "@/components/TransitionComponent";

const Home = lazy(() => import('../Pages/Home/Home'));
const AddProperty = lazy(() => import('@/Pages/AddProperty/AddProperty'));
const AreaGuide = lazy(() => import("@/Pages/Guides/AreaGuide"));
const BuySellGuide = lazy(() => import('@/Pages/Guides/BuySellGuide'));
const LoanCalculator = lazy(() => import("@/Pages/Guides/LoanCalculator"));
const ByuingPropertyGuide = lazy(() => import("@/components/PageComponents/GuidesPage/BuyingPropertyGuide/ByuingPropertyGuide"));

export const router = createBrowserRouter([
    {
        path: "/",
        element: <TransitionComponent><Main /></TransitionComponent>,
        children: [
            { path: "/", element: <Home /> },
            { path: "add_property", element: <AddProperty /> },
            { path: "area_guide", element: <AreaGuide /> },
            { path: "buy_sell_guide", element: <BuySellGuide /> },
            { path: "loan_calculator", element: <LoanCalculator /> },
            { path: "buyers_guide", element: <ByuingPropertyGuide /> },
            { path: "seller_guide", element: <SellGuide /> }
        ]
    }
]);
