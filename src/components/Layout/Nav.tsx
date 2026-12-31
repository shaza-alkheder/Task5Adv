import { useState } from "react";
import type { NavInterface } from "../../interfaces";
import { NavLink } from "react-router-dom";
import { HiX } from "react-icons/hi";
import { GiHamburgerMenu } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../redux/store";
import { toggleTheme } from "../../redux/slices/themeSlice";
import { GoSun } from "react-icons/go";
import { IoMoonOutline } from "react-icons/io5";

const Nav = ({ navItems }: NavInterface) => {
    const [isMenu, setIsMenu] = useState<boolean>(false);
    const closeMenu = (): void => {
        setIsMenu(false)
    }

    const toggleMenu = (): void => {
        setIsMenu((prev) => !prev)
    }

    // const [mode, setMode] = useState<boolean>(false)
    const dispatch = useDispatch<AppDispatch>();

    const isDarkMode = useSelector(
        (state: RootState) => state.theme.isDarkMode
    );
    return (
        <>
            <nav className="flex justify-between items-center px-[20px] py-[20px] lg:px-[112px] lg:py-[30px] ">
                <h1 className="font-['Inter'] font-semibold text-lg lg:text-xl leading-[24px]">Your Name</h1>

                <div className="hidden justify-center items-center  gap-[14px]   md:flex lg:flex">

                    <ul className={`navLinks ${isMenu ? 'opacity-100  translate-y-0 pointer-events-auto' : ''} hidden md:flex lg:flex justify-between items-center gap-[14px]  font-['Inter'] font-normal text-lg lg:text-xl leading-[24px]`}>
                        {
                            navItems.map((navItem, index) => (
                                <li key={index} className="p-2">
                                    <NavLink to={navItem.route} className={({ isActive }) => isActive ? "border-b-1" : ""} onClick={closeMenu}>{navItem.content}</NavLink>
                                </li>
                            ))
                        }
                    </ul>
                    <button
                        onClick={() => dispatch(toggleTheme())}
                        className="relative flex items-center w-[96px] h-[40px] rounded-full px-4 transition-all duration-300 bg-[#090D1F] dark:bg-white"
                        aria-label="Toggle theme"
                        aria-pressed={isDarkMode}
                    >
                        <span
                            className={`relative z-10 w-[24px] h-[24px] rounded-full bg-white dark:bg-[#090D1F] transition-transform duration-300 ${isDarkMode ? "translate-x-0" : "translate-x-[40px]"
                                }`}
                        />
                        <GoSun
                            className={`absolute left-[12px] text-white dark:text-[#090D1F] text-[24px] transition-opacity ${isDarkMode ? "opacity-0" : "opacity-100"
                                }`}
                        />

                        <IoMoonOutline
                            className={`absolute right-[12px] text-white dark:text-[#090D1F]  text-[24px] transition-opacity ${isDarkMode ? "opacity-100" : "opacity-0"
                                }`}
                        />


                    </button>

                </div>
                <button className='menu Btnblock  md:hidden lg:hidden ' onClick={toggleMenu} aria-label="Toggle navigation menu" aria-expanded={isMenu}>
                    <GiHamburgerMenu />

                </button>

            </nav >
            {isMenu && (
                <div className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-white dark:bg-[#090D1F] px-6 py-10 md:hidden">


                    {/* <div> */}
                    <h1 className="font-['Inter'] font-semibold text-xl leading-[24px]">
                        Your Name
                    </h1>


                    <div className="flex flex-col items-center gap-8">

                        <ul className="flex flex-col items-center gap-7 font-['Inter'] font-normal text-xl">
                            {navItems.map((navItem, index) => (
                                <li key={index}>
                                    <NavLink
                                        to={navItem.route}
                                        onClick={closeMenu}
                                        className={({ isActive }) =>
                                            isActive
                                                ? "border-b-2 pb-1"
                                                : ""
                                        }
                                    >
                                        {navItem.content}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>

                        {/* Theme Button */}
                        <button
                            onClick={() => dispatch(toggleTheme())}
                            className="relative flex items-center w-[96px] h-[40px] rounded-full px-4 transition-all duration-300 bg-[#090D1F] dark:bg-white"
                            aria-label="Toggle theme"
                            aria-pressed={isDarkMode}
                        >
                            <span
                                className={`relative z-10 w-[24px] h-[24px] rounded-full bg-white dark:bg-[#090D1F] transition-transform duration-300 ${isDarkMode ? "translate-x-0" : "translate-x-[40px]"
                                    }`}
                            />

                            <GoSun
                                className={`absolute left-[12px] text-white dark:text-[#090D1F] text-[24px] ${isDarkMode ? "opacity-0" : "opacity-100"
                                    }`}
                            />

                            <IoMoonOutline
                                className={`absolute right-[12px] text-white dark:text-[#090D1F] text-[24px] ${isDarkMode ? "opacity-100" : "opacity-0"
                                    }`}
                            />
                        </button>
                    </div>
                    {/* </div> */}


                    <button
                        onClick={closeMenu}
                        className="text-3xl"
                        aria-label="Close navigation menu"
                    >
                        <HiX />
                    </button>

                </div>
            )}
        </>
    )
}

export default Nav
