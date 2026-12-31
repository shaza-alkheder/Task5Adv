import { footerLinks } from "../../data/footer";
import type { FooterProps } from "../../interfaces";

const Footer = ({ links = footerLinks }: FooterProps) => {
    return (
        <footer className="flex w-full flex-col items-center gap-7.5 px-8 py-7.5 text-[20px] font-normal text-[#1A1A1A] dark:text-white md:flex-row md:items-start md:gap-3.5 lg:px-28">

            <span className="order-2 md:order-1">
                © 2023
            </span>

            <div className="order-1 mt-7.5 flex flex-col items-center gap-2 sm:flex-row lg:gap-3.5 md:order-2 md:mt-0 md:items-start">
                {links.map((item) => (
                    <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel=""
                        className=" text-[#1A1A1A]"
                    >
                        {item.label}
                    </a>
                ))}
            </div>

        </footer>
    );
};

export default Footer;