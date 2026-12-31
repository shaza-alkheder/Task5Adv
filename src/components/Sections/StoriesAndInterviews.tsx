
const StoriesAndInterviews = () => {
    return (
        <section
            className={`px-8 mx-auto w-full max-w-[744px] text-center `}
        >
            <p className="mb-3  text-base font-semibold text-[#7F56D9]">
                Newsletters
            </p>


            <h2 className="mb-6  text-5xl font-semibold text-[#1A1A1A] dark:text-white text-left md:text-center">
                Stories and interviews
            </h2>


            <p className="mb-10 text-xl leading-7.5 text-[#667085] dark:text-[#C0C0C0] text-left md:text-center  w-full ">
                Subscribe to learn about new product features, the latest in technology,
                solutions, and updates.
            </p>

            <form className="text-left max-w-123.5  md:mx-auto"
            >
                <div className="mx-auto flex flex-col items-start gap-4 md:flex-row md:items-center">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className=" text-[#1A1A1A]  bg-white w-full rounded-lg border border-[#D0D5DD] px-4 py-3  placeholder:text-[#667085] dark:bg-transparent dark:text-white"
                    />

                    <input
                        type="submit"
                        value="Subscribe"
                        className="font-medium w-fit px-5 py-3 rounded-lg   text-white cursor-pointer   bg-[#7F56D9]"
                    />
                </div>

                <p className="text-[#667085]  dark:text-[#C0C0C0] text-sm  mt-2  ">
                    We care about your data in our{" "}
                    <a
                        href="#"
                        className="underline underline-offset-2  dark:hover:text-white hover:text-[#1A1A1A]"
                    >
                        privacy policy
                    </a>
                </p>
            </form>
        </section>
    );
};

export default StoriesAndInterviews;