import { useSelector } from "react-redux";
import StoriesAndInterviews from "../components/Sections/StoriesAndInterviews"
import type { RootState } from "../redux/store";
import PostCard from "../components/UI/PostCard";

const NewsletterPage = () => {
    const { posts } = useSelector(
        (state: RootState) => state.posts
    );

    const recentPosts = [...posts].reverse().slice(0, 3);
    return (
        <>
            <div className="mt-7.5">
                <StoriesAndInterviews />
                <section className="w-full px-5 py-7.5 lg:px-28">
                    <h2 className="mb-8 text-2xl font-semibold text-[#1A1A1A] dark:text-white leading-8">
                        All blog posts
                    </h2>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {recentPosts.map((post, index) => (
                            <div
                                key={post.id}
                                className={index === 2 ? "sm:col-span-2 lg:col-span-1" : ""}
                            >
                                <PostCard post={post} />
                            </div>
                        ))}
                    </div>
                </section>
            </div>

        </>
    )
}

export default NewsletterPage
