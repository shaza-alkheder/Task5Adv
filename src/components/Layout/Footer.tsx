import { footerLinks } from "../../data/footer"
import type { FooterProps } from "../../interfaces"

const Footer = ({ links = footerLinks }: FooterProps) => {
    return (
        <>
            <footer className="w-full font-inter px-8 py-7.5 flex flex-col md:flex-row gap-7.5 md:gap-3.5 items-center text-[20px] font-normal text-[#1A1A1A] dark:text-white lg:px-28">

                <span className="order-2 md:order-1">
                    © 2023
                </span>

                <div className="order-1 md:order-2 flex flex-col sm:flex-row items-center gap-3.5">

                    {links.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors"
                        >
                            {item.label}
                        </a>
                    ))}

                </div>

            </footer>
        </>
    )
}

export default Footer 
