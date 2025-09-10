import { Link } from "react-router";
import type { Post } from "~/types";

type LatestPostsProps = {
    posts: Post[];
    limit?: number // ? tells this is optional not mandatory
}

const LatestPosts = ({posts, limit = 3} : LatestPostsProps) => {
    //Sorting Posts 
    const sorted = [...posts].sort((a:Post, b:Post) => {
        return new Date(b.date).getTime() - new Date (a.date).getTime();
    }); // it gets the sorted Posts

    const latest = sorted.slice(0, limit);
    return ( 
        <section className="max-w-6xl mx-auto px-6 py-12 ">
            <h2 className="text-2xl font-bold mb-6">Latest Posts</h2>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {latest.map((post) => (
                    <Link
                    key={post.slug}
                    to={`/blog/${post.slug}`}
                    className="block p-4 border border-gray-700 rounded-lg bg-gray-800
                    hover:shadow-md transition"
                    >
                    <h3 className="text-lg font-bold text-blue-500">{post.title}</h3>
                    <p className="text-sm text-gray-400 mb-2">{post.excerpt}</p>
                    <p className="block mt-3 text-sm text-gray-400">{new Date (post.date).toDateString()}</p>
                    </Link>
                ))}
            </div>
        </section>
     );
}
 
export default LatestPosts;