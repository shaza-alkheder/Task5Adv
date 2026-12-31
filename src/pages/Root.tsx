import Header from '../components/Layout/Header'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Layout/Footer'
import { useSelector } from 'react-redux';
import type { RootState } from '../redux/store';

const Root = () => {
    const isDarkMode = useSelector(
        (state: RootState) => state.theme.isDarkMode
    );
    return (
        <div className={isDarkMode ? "dark" : ""}>
            <div className="min-h-screen flex flex-col bg-white text-gray-900 dark:bg-[#0B1020] dark:text-white transition-colors duration-300">

                <Header />
                <main >
                    <Outlet />
                </main>

                <Footer />
            </div>
        </div>
    )
}

export default Root
