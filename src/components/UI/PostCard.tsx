import { Link } from "react-router-dom"
import type { Post, PostsInterface } from "../../interfaces"
import { GoArrowUpRight } from "react-icons/go"
interface PostCardProps {
    post: Post;
    className?: string;
}
const PostCard = ({ post, className = "" }: PostCardProps) => {
    return (
        <>
            <div className={`flex flex-col min-w-0 ${className}`}>


                <Link to={`/blog/${post.id}`}>
                    <img
                        src={post.image}
                        alt={post.title}
                        className="w-full aspect-[16/10] object-cover"
                    />
                </Link>


                <p className="text-sm font-semibold text-[#6941C6] mt-8">
                    {post.author} {post.date}
                </p>


                <div className="flex justify-between items-start gap-2 mt-3">
                    <Link
                        to={`/blog/${post.id}`}
                        className="flex-1"
                    >
                        <h3 className="font-semibold text-2xl leading-8 text-[#1A1A1A] dark:text-white hover:underline">
                            {post.title}
                        </h3>
                    </Link>

                    <Link
                        to={`/blog/${post.id}`}
                        aria-label={`Read ${post.title}`}
                        className="shrink-0 text-2xl text-[#1A1A1A] dark:text-white"
                    >
                        <GoArrowUpRight />
                    </Link>
                </div>


                <p className="text-[#667085] dark:text-gray-400 mt-3 leading-6 text-base line-clamp-2">
                    {post.description}
                </p>


                <div className="flex flex-wrap gap-2 mt-6">
                    {post.categories.map((category, index) => (
                        <span
                            key={`${category.name}-${index}`}
                            className={`
                            ${category.color}
                            ${category.bgColor}
                            px-[10px] py-1
                            rounded-2xl
                            text-sm
                            font-medium
                        `}
                        >
                            {category.name}
                        </span>
                    ))}
                </div>

            </div>
        </>
    )
}

export default PostCard
