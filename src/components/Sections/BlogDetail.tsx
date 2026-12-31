import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import type { RootState } from "../../redux/store";
import PostCard from "../UI/PostCard";

const BlogDetail = () => {
    const { id } = useParams();

    const { posts } = useSelector(
        (state: RootState) => state.posts
    );

    const post = posts.find(item => item.id === Number(id));

    const recentPosts = [...posts]
        .reverse()
        .filter(item => item.id !== Number(id))
        .slice(0, 8);
    if (!post) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
                <h2 className="text-2xl font-semibold dark:text-white">
                    Article not found
                </h2>

            </div>
        );
    }
    return (
        <>
            <section className="w-full px-5 lg:px-28 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-8 px-8">
                    <aside className="order-2 lg:order-1 min-w-0">
                        <h2 className="text-2xl font-semibold text-[#1A1A1A] dark:text-white mb-8">
                            Recent blog posts
                        </h2>
                        <div className="flex flex-col gap-8">

                            {recentPosts.map(item => (
                                <PostCard
                                    key={item.id}
                                    post={item}
                                    className="
                                    [&_img]:aspect-video!
                                    [&_p:first-of-type]:mt-8!
                                    [&_p:first-of-type]:text-sm!
                                    [&_h3]:text-lg!
                                    [&_p]:text-sm!
                                    [&_p]:leading-6!
                                    [&_p]:mt-2!
                                    [&_span]:text-xs!
                                    [&_div:last-child]:mt-3!
                                "
                                />
                            ))}

                        </div>

                    </aside>
                    <div className="order-1 lg:order-2 min-w-0">
                        <p className="text-sm font-semibold text-[#6941C6]">
                            {post.author}  {post.date}
                        </p>
                        <h1 className="text-4xl  font-bold leading-8 text-[#1A1A1A] dark:text-white mt-8 ">
                            {post.title}
                        </h1>
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-auto mt-8"
                        />
                        <p className="text-[#667085] dark:text-[#C0C5D0] leading-6 text-base mt-8">
                            {post.description}
                        </p>
                        <div className="flex flex-col gap-10 mt-8">

                            {post.sections.map((section, index) => (
                                <div
                                    key={index}
                                    className="flex flex-col gap-5"
                                >
                                    <h2 className="text-[#667085] dark:text-[#C0C5D0] leading-6 text-base text-center font-bold">
                                        {section.title}
                                    </h2>
                                    <img
                                        src={section.image}
                                        alt={`${post.title} section ${index + 1}`}
                                        className="w-full h-auto "
                                    />
                                    <h2 className="text-[#667085] dark:text-[#C0C5D0] leading-6 text-lg font-bold">
                                        {section.subTitle}
                                    </h2>
                                    <h2 className="text-[#667085] dark:text-[#C0C5D0] leading-6 text-base font-bold ">
                                        {section.headindSubTitle}
                                    </h2>
                                    <p className="text-[#667085] dark:text-[#C0C5D0] leading-6 text-base ">
                                        {section.content}
                                    </p>


                                </div>
                            ))}

                        </div>
                        <div className="flex flex-wrap gap-2 mt-6">

                            {post.categories.map((category, index) => (
                                <span
                                    key={`${category.name}-${index}`}
                                    className={`
                                    ${category.color}
                                    ${category.bgColor}
                                    px-2.5 py-1
                                    rounded-2xl
                                    text-sm font-medium
                                `}
                                >
                                    {category.name}
                                </span>
                            ))}

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default BlogDetail
