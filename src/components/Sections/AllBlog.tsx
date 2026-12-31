import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../redux/store";
import { setCurrentPage } from "../../redux/slices/postSlice";
import PostCard from "../UI/PostCard";
import { IoArrowBack, IoArrowForward } from "react-icons/io5";

const AllBlog = () => {
    const dispatch = useDispatch<AppDispatch>();

    const {
        posts,
        currentPage,
        postsPerPage,
    } = useSelector((state: RootState) => state.posts);
    // const orderedPosts = [...posts].reverse();
    const orderedPosts = posts;
    const totalPages = Math.ceil(orderedPosts.length / postsPerPage);

    const startIndex = (currentPage - 1) * postsPerPage;

    const currentPosts = orderedPosts.slice(
        startIndex,
        startIndex + postsPerPage
    );

    const pageChange = (page: number) => {
        dispatch(setCurrentPage(page));
    };
    const paginationNumbers = () => {
        const pages: (number | string)[] = [];

        if (totalPages <= 6) {
            return Array.from(
                { length: totalPages },
                (_, index) => index + 1
            );
        }

        pages.push(1, 2, 3);
        pages.push("...");
        pages.push(
            totalPages - 2,
            totalPages - 1,
            totalPages
        );

        return pages;
    };

    return (
        <>
            <section className="flex flex-col px-5 lg:px-28 w-full mt-7.5 py-7.5 gap-8">

                <h2 className="font-semibold text-[#1A1A1A] dark:text-white text-2xl leading-8">
                    All blog posts
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2  gap-6 lg:grid-cols-3  md:gap-y-6 md:gap-x-4 lg:gap-y-12 lg:gap-x-8 ">

                    {currentPosts.map((post) => (
                        <PostCard
                            key={post.id}
                            post={post}
                        />
                    ))}

                </div>


                {totalPages > 1 && (
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-5 border-t border-gray-200 dark:border-gray-700 pt-6 mt-4">
                        <button
                            onClick={() => pageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="flex items-center gap-2 text-sm text-[#667085] disabled:opacity-40 order-1 sm:order-0"
                        >
                            <IoArrowBack /> Previous
                        </button>

                        <div className="flex items-center justify-center gap-2 order-2 sm:order-0">
                            {paginationNumbers().map((page, index) => (
                                page === "..." ? (
                                    <span
                                        key={`dots-${index}`}
                                        className="w-6 text-center text-[#667085]"
                                    >
                                        ...
                                    </span>
                                ) : (
                                    <button
                                        key={page}
                                        onClick={() => pageChange(page as number)}
                                        className={`
                                            w-10 h-10 rounded-lg text-sm
                                            ${currentPage === page
                                                ? "bg-[#F9F5FF] text-[#7F56D9] dark:text-[#112211] dark:bg-white"
                                                : "text-[#667085] hover:bg-gray-100 dark:hover:bg-[#EFEFEF] dark:text-[#EFEFEF]"}
                                        `}
                                    >
                                        {page}
                                    </button>
                                )
                            ))}
                        </div>

                        <button
                            onClick={() => pageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="flex items-center gap-2 text-sm text-[#667085] disabled:opacity-40 order-3 sm:order-0"
                        >
                            Next <IoArrowForward />
                        </button>

                    </div>
                )}

            </section>
        </>
    )
}

export default AllBlog
