

import { forwardRef, useState } from "react";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import logo from '../../assets/images/Favicon1.png'
import submenuBg from '../../assets/images/Favicon2.png'
import { HiOutlineMenuAlt1 } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";
import { Badge } from "@/components/ui/badge";





const Navbar = () => {
    const [open, setOpen] = useState(false);
    const components = [
        {
            title: "Home Loan",
            href: "/home_loan",
        },
        {
            title: "Interior",
            href: "/interior",
        },
        {
            title: "Legal Services",
            href: "/legal_services",
        }
    ];

    // const handleNavOnScroll = () => {
    //     document.addEventListener('scroll',)
    // }
    const ListItem = forwardRef(({ className, title, href, children, ...props }, ref) => {
        return (
            <li>
                <NavigationMenuLink asChild>
                    <Link to={href}
                        ref={ref}
                        onClick={() => setOpen(false)}
                        className={cn(
                            "block w-full select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-[#6633ff] hover:text-white focus:bg-accent focus:text-accent-foreground",
                            className
                        )}
                        {...props}
                    >
                        <div className="text-sm font-medium leading-none">{title}</div>
                    </Link>
                </NavigationMenuLink>
            </li>
        );
    });
    ListItem.displayName = "ListItem";

    return (
        <div className="py-5 bg-blue-100 bg-opacity-70 md:bg-transparent">
            <div className='flex flex-row px-5 lg:w-4/5 mx-auto justify-between items-center'>

                <Link to={'/'}><img className='w-10 z-50' src={logo} alt="logo" /></Link>
                <div className="md:hidden text-blue-700" onClick={() => setOpen(!open)}>
                    {
                        open ? <IoMdClose className="text-3xl "></IoMdClose> : <HiOutlineMenuAlt1 className="text-3xl"></HiOutlineMenuAlt1>
                    }
                </div>
                <NavigationMenu className={`bg-blue-100 bg-opacity-70 md:bg-background absolute ${open ? "top-[70px] h-screen  bottom-0 duration-1000 left-0 right-0" : " md:relative duration-1000 md:h-auto h-screen -top-full left-0 right-0"}`}>
                    <NavigationMenuList className={`w-screen md:w-full ${open && "relative"}`}>

                        <NavigationMenuItem>
                            <Link target="_self" onClick={() => setOpen(false)} to="add_property">
                                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                                    Add Property
                                </NavigationMenuLink>
                            </Link>
                        </NavigationMenuItem>

                        <NavigationMenuItem>
                            <NavigationMenuTrigger>Guides</NavigationMenuTrigger>
                            <NavigationMenuContent className="">
                                <ul className={`md:grid flex flex-col gap-3 p-3 md:w-72 h-auto right-0 left-0 lg:grid-cols-2`}>
                                    <li style={{ backgroundImage: `url(${submenuBg})` }} className="bg-cover bg-center w-fit hidden md:block row-span-3 rounded-none">
                                        <NavigationMenuLink className="w-full" asChild>
                                            <Link
                                                className="flex h-full w-full select-none flex-col justify-end rounded-none bg-white bg-opacity-70 p-3 no-underline outline-none focus:shadow-md"
                                                to="/"
                                            >
                                                <div className="mb-4 mt-4 text-lg font-medium">
                                                    <img className="w-40" src={logo} alt="logo" />
                                                </div>
                                                <p className="text-sm font-medium leading-tight text-black">
                                                    You can check our guides here
                                                </p>
                                            </Link>
                                        </NavigationMenuLink>
                                    </li>
                                    {/* <div className="h-full"> */}
                                    <ListItem href="/area_guide" title="Area Guides">
                                    </ListItem>
                                    <ListItem href="/buy_sell_guide" title="Buy/Sell Guide">
                                    </ListItem>
                                    <ListItem href="/loan_Calculator" title="Loan Calculator">
                                    </ListItem>
                                    {/* </div> */}
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>

                        <NavigationMenuItem>
                            <NavigationMenuTrigger>
                                <Badge variant={'destructive'} className={'absolute -top-3 lg:-right-6 md:-right-2'}>
                                    upcoming
                                </Badge>
                                Services
                            </NavigationMenuTrigger>
                            <NavigationMenuContent>
                                <ul className="grid md:w-72 gap-3 p-4 grid-cols-2 bg-transparent">
                                    {components.map((component) => (
                                        <ListItem
                                            key={component.title}
                                            title={component.title}
                                            href={component.href}
                                        >
                                            {component.description}
                                        </ListItem>
                                    ))}
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>

                    </NavigationMenuList>
                </NavigationMenu>
            </div>
        </div >
    );
};

export default Navbar;
