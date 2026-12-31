import { useSelector } from 'react-redux';
import type { RootState } from '../../redux/store';
import { Link } from 'react-router-dom';
import { GoArrowUpRight } from 'react-icons/go';

const RecentBlog = () => {
    const { posts } = useSelector(
        (state: RootState) => state.posts
    );
    const orderedPosts = [...posts].reverse();
    const recentPosts = orderedPosts.slice(0, 4);

    return (
        <>
            <section className="flex flex-col px-5 lg:px-28 w-full mt-7.5 py-7.5 gap-8">

                <h2 className="font-semibold text-[#1A1A1A] dark:text-white text-2xl leading-8">
                    Recent blog posts
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {recentPosts.map((post, index) => (
                        <div
                            key={post.id}
                            className={`
                                min-w-0
                                ${index === 0 ? "lg:row-span-2" : ""}
                               ${index === 1 || index === 2
                                    ? "flex flex-col md:flex-row gap-4 "
                                    : ""}
                                ${index === 3
                                    ? "lg:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center"
                                    : ""}
                            `}
                        >
                            <Link
                                to={`/blog/${post.id}`}
                                className={`
        block min-w-0
        ${index === 1 || index === 2
                                        ? "md:w-1/2 md:shrink-0 md:self-stretch"
                                        : ""}
    `}
                            >
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className={`
                                   w-full
                                    ${index === 0
                                            ? "aspect-[16/6] mb-6"
                                            : index === 1 || index === 2
                                                ? "aspect-video md:aspect-auto md:h-full"
                                                : "aspect-video"}
    `}
                                />
                            </Link>

                            <div className="flex-1 min-w-0 mt-3">

                                <p className="font-semibold text-sm text-[#6941C6]">
                                    {post.author}  {post.date}
                                </p>

                                <div className="flex justify-between mt-3 pr-3">
                                    <Link to={`/blog/${post.id}`}>
                                        <h3 className={`font-semibold text-2xl text-[#1A1A1A] dark:text-white ${index === 1 || index === 2 ? "md:text-lg lg:text-lg" : ""
                                            }`}>
                                            {post.title}
                                        </h3>
                                    </Link>

                                    <Link
                                        to={`/blog/${post.id}`}
                                        aria-label={`Read ${post.title}`}
                                    >
                                        <GoArrowUpRight className="text-2xl text-[#1A1A1A] dark:text-white" />
                                    </Link>
                                </div>

                                <p
                                    className={`text-[#667085] dark:text-gray-400 mt-3 leading-6 text-base ${index === 3 ? "line-clamp-4 pr-10 pl-3" : "line-clamp-3 "
                                        }`}
                                >
                                    {post.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mt-6">
                                    {post.categories.map((category, i) => (
                                        <span
                                            key={`${category.name}-${i}`}
                                            className={`
                                                ${category.color}
                                                ${category.bgColor}
                                               px-2.5 py-0.5
                                                rounded-2xl text-sm font-medium
                                            `}
                                        >
                                            {category.name}
                                        </span>
                                    ))}
                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            </section>
        </>
    )
}

export default RecentBlog
