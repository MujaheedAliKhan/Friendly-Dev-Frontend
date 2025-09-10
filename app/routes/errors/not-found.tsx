import { Link } from "react-router";

const notFoundPage = () => {
    return ( 
        <div className="flex flex-col font-extrabold justify-center items-center text-center px-6 min-h-[70vh]">
            <h1 className="text-6xl text-blue-600 mb-2">404</h1>
            <p className="text-2xl text-gray-100 font-semibold mb-2">Page Not Found</p>
            <p className="text-gray-400">Sorry, the page you are looking for does not found</p>
            <p>
                <Link 
                to={'/'}
                className="inline-block rounded-lg px-4 py-2 bg-blue-500 text-white transition hover:bg-blue-800 mt-4">
                Go Home
                </Link>
            </p>
        </div>
     );
}
 
export default notFoundPage;