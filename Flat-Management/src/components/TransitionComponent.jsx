

// import React, { useContext } from 'react';
// import { useLocation } from 'react-router-dom';
// import gsap from 'gsap';
// import TransitionContext from '@/states/TransitionProvider';
// import { SwitchTransition, Transition } from 'react-transition-group';

// const TransitionComponent = ({ children }) => {
//     const location = useLocation();
//     const { toggleCompleted } = useContext(TransitionContext);

//     const enterAnimation = (node) => {
//         toggleCompleted(false);
//         gsap.set(node, { autoAlpha: 0, scale: 0.9, xPercent: -100 });
//         gsap
//             .timeline({
//                 paused: true,
//                 onComplete: () => toggleCompleted(true),
//             })
//             .to(node, { autoAlpha: 1, duration: 0.25, xPercent: 0, ease: "slow(0.7,0.7,false)" })
//             .to(node, { scale: 1, duration: 0.25, ease: "slow(0.7,0.7,false)" })
//             .play();
//     };

//     const exitAnimation = (node) => {
//         gsap
//             .timeline({ paused: true })
//             .to(node, { scale: 0, duration: 0, ease: "slow(0.7,0.7,false)" })
//             .to(node, { xPercent: 100, duration: 0, autoAlpha: 0, ease: "slow(0.7,0.7,false)" })
//             .play();
//     };

//     return (
//         <SwitchTransition>
//             <Transition
//                 key={location.pathname}
//                 timeout={500}
//                 onEnter={enterAnimation}
//                 onExit={exitAnimation}
//             >
//                 {children}
//             </Transition>
//         </SwitchTransition>
//     );
// };

// export default TransitionComponent;


import React, { useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import TransitionContext from '@/states/TransitionProvider';
import { SwitchTransition, Transition } from 'react-transition-group';

const TransitionComponent = ({ children }) => {
    const location = useLocation();
    const { toggleCompleted } = useContext(TransitionContext);

    const enterAnimation = (node) => {
        gsap.set(node, { autoAlpha: 0, scale: 0.9, xPercent: -100 });
        gsap
            .timeline({
                onComplete: () => {
                    toggleCompleted(true);
                    gsap.killTweensOf(node); // Clear the animation from memory
                },
            })
            .to(node, { autoAlpha: 1, duration: 0.25, xPercent: 0, ease: "power2.out" })
            .to(node, { scale: 1, duration: 0.25, ease: "power2.out" });
    };

    const exitAnimation = (node) => {
        gsap
            .timeline({
                onComplete: () => {
                    toggleCompleted(false)
                    gsap.killTweensOf(node); // Clear the animation from memory
                },
            })
            .to(node, { scale: 0, duration: 0, ease: "power3.in" })
            .to(node, { xPercent: 100, duration: 0, autoAlpha: 0, ease: "power3.in" });
    };

    useEffect(() => {
        toggleCompleted(true); // Ensure toggleCompleted is true initially
    }, [toggleCompleted]);

    return (
        <SwitchTransition>
            <Transition
                key={location.pathname}
                timeout={500}
                onEnter={enterAnimation}
                onExit={exitAnimation}
            >
                {children}
            </Transition>
        </SwitchTransition>
    );
};

export default TransitionComponent;

