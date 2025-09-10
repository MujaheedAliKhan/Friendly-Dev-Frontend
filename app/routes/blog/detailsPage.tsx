import ReactMarkdown from 'react-markdown';
import type { Route } from './+types/detailsPage';
import type { Post, StrapiPosts, StrapiResponse } from '~/types';
import { Link } from 'react-router';

// Loading data from client side through Loader()
// const url = await new URL('/posts-meta.json', request.url); // getting the URL to Fetch
// const res =  await fetch(url.href); // Fetching
// const index = await res.json(); // storing the fetchdata in the index
// const Post = index.find((post : Post) => post.slug === slug ); // matched slug should show 
export async function loader ({request, params}: Route.LoaderArgs){
    const { slug } = params; // getting the slug from URL's

    const res =  await fetch(`${import.meta.env.VITE_API_URL}/posts?filters[slug][$eq]=${slug}&populate=image`)
    if(!res.ok) throw new Error ('Failed to FetchData'); // checking the fetchdata

    const json:StrapiResponse<StrapiPosts> = await res.json();
    if(!json.data.length) throw new Response ('Not Found'), {status : 404};

    const item = json.data[0];

    const post = {
        id:item.id,
        title:item.title,
        slug:item.slug,
        excerpt: item.excerpt,
        date:item.date,
        body:item.body,
        image: item.image?.url ? `${item.image.url}`:
        '/images/no-image.png',
    }
    // //Dynamically import markdown
    // const markDown = await import(`../../posts/${slug}.md?raw`); 
    // // it gets the raw data of markdown which is in the posts folder

    return { post };
}

type BlogPostDetailsPage = {
    loaderData: {
        post: Post
    }
}

//Destructuring with LoaderData
const BlogDetailsPage = ({loaderData}: BlogPostDetailsPage) => {
    const { post } = loaderData;

    return ( 
        <div className='max-w-3xl mx-auto px-6 p-12 bg-gray-900'>
            <h1 className='text-2xl text-blue-400 font-bold mb-2'>{post.title}</h1>
            <p className='text-sm text-gray-400 mb-2 font-bold'>{new Date(post.date).toDateString()}</p>
            <img src={post.image} alt={post.title}
            className='w-full h-64 rounded-lg object-cover mb-4'/>
            <div className='prose prose-invert max-w-none mb-12'>
                 {/*if we use plugin {@tailwingcss/typography} we have use this prose prose-invert 
                 it gives automated styling to that particular div or any other   */}
                <ReactMarkdown >
                    {post.body}
                </ReactMarkdown>
            </div>
            <Link to={'/blog'}
            className='inline-block px-4 py-2 bg-blue-500 hover:bg-blue-800 transition duration-300 rounded-lg font-bold'>
                ← Bact To Posts
            </Link>
        </div>
     );
}
 
export default BlogDetailsPage;