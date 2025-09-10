import { useState } from "react";
import type { Route } from "./+types/index";
import PostCard from "~/components/PostCard";
import type { Post, StrapiPosts, StrapiResponse } from "~/types";
import Pagination from "~/components/Pagination";
import PostFilter from "~/components/PostFilter";

export async function loader({request}: Route.LoaderArgs):Promise<{posts: Post[]}>{
    // // if we use urls like this means it can be deploy instead of other varaition
    // const url = new URL('/posts-meta.json', request.url);
    // const res =  await fetch (url.href);
    const res = await fetch(`${import.meta.env.VITE_API_URL}/posts?populate=image&sort=date:desc`)

    if(!res.ok) throw new Error('Failed to fetch data');

    const json: StrapiResponse<StrapiPosts> = await res.json();

    const posts = json.data.map((item) => ({
        id:item.title,
        title: item.title,
        excerpt:item.excerpt,
        slug: item.slug,
        date:item.date,
        body: item.body,
        image: item.image?.url ? `${item.image.url}`:
        '/images/no-image.png',
    }))

    // const data = await res.json();
    // data.sort ((a:Post, b:Post) => {
    //     return new Date (b.date).getTime() - new Date(a.date).getTime(); 
    //  }) this whole thing doing in the API

    return { posts };
}

const BlogPage = ({loaderData}: Route.ComponentProps) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerpage = 2;
    
    const { posts } = loaderData; // destructing the obj

    //Filtering the posts
    const filteredPosts = posts.filter((post) => {
        const query = searchQuery.toLowerCase();
        return(
            post.title.toLowerCase().includes(query) ||  // here includes checks if the search word exists inside text
            post.excerpt.toLowerCase().includes(query)
        )
    })

    const totalPages = Math.ceil(filteredPosts.length / postsPerpage);

    const indexOfLast = currentPage * postsPerpage;
    const indexOfFirst = indexOfLast - postsPerpage;

    const currentPosts  = filteredPosts.slice(indexOfFirst, indexOfLast);

    // Example the work done like this 
    // Page 1 → Post1, Post2, Post3
    // Page 2 → Post4, Post5, Post6
    // Page 3 → Post7, Post8, Post9
    // Page 4 → Post10
    
    console.log(posts);
    return ( 
        <div className="max-w-3xl mx-auto mt-10 py-6 px-6 bg-gray-900">
            <h2 className="font-bold my-6 px-6 text-3xl">📝Blog</h2>
            
            <PostFilter searchQuery={searchQuery} 
            onSearchChange={(query) => {
                setSearchQuery(query)
                setCurrentPage(1);
            }}/>

            <div className="space-y-8">
                {currentPosts.length === 0 ? (
                    <p className="text-gray-400 text-md text-center">No Posts Found</p>
                ) : (currentPosts.map((post) => (
                <PostCard key={post.slug} post={post}/>
            ))) }
            </div>
            
            {
                totalPages > 1 && (
                    <Pagination 
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={(page) => setCurrentPage(page)}
                    />
                )
            }
        </div>
     );
}
 
export default BlogPage;