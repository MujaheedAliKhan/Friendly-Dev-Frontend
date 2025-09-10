import type { Post } from "~/types";
import { Link } from "react-router";
import { img } from "framer-motion/m";
const PostCard = ({post}: {post : Post}) => {
    return ( 
        <article
                     
            className="bg-gray-800 p-6 rounded-lg shadow-md mt-4">
                <h2 className="text-blue-400 font-bold text-xl">{post.title}</h2>
                <p className="mb-2 text-sm text-gray-200">{post.excerpt}</p>
                <p className="mb-2 text-sm text-gray-300">{new Date(post.date).toDateString()}</p>
                {post.image && (
                    <img src={post.image} alt={post.title}
                    className="w-full rounded-lg h-48 object-cover mb-4" />
                )}
                <Link 
                to={`/blog/${post.slug}`}
                className="text-blue-400  transition duration-200 hover:underline"
                >
                Read More → 
                </Link>
        </article> 
     );
}
 
export default PostCard;