// import React, { Suspense } from 'react'
// import ReactDOM from 'react-dom/client'
// import App from './App.jsx'
// import './index.css'
// import {
//   RouterProvider,
// } from "react-router-dom";
// import { router } from './routes/Routes.jsx';
// import { HelmetProvider } from 'react-helmet-async';
// import { RecoilRoot } from 'recoil';
// import LoadingComponent from './components/shared_components/SearchComponents/LoadingComponent.jsx';
// import TransitionContext from './states/TransitionProvider.jsx';
// import TransitionProvider from './states/TransitionProvider.jsx';

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <TransitionProvider>
//       <Suspense fallback={<LoadingComponent></LoadingComponent>}>
//         <HelmetProvider>
//           <RouterProvider router={router} />
//         </HelmetProvider>
//       </Suspense>
//     </TransitionProvider>
//   </React.StrictMode>,
// )
import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes/Routes.jsx';
import { HelmetProvider } from 'react-helmet-async';
import { RecoilRoot } from 'recoil';
import LoadingComponent from './components/shared_components/SearchComponents/LoadingComponent.jsx';
import { TransitionProvider } from './states/TransitionProvider.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RecoilRoot>
      <TransitionProvider>
        <Suspense fallback={<LoadingComponent />}>
          <HelmetProvider>
            <RouterProvider router={router} />
          </HelmetProvider>
        </Suspense>
      </TransitionProvider>
    </RecoilRoot>
  </React.StrictMode>
);

