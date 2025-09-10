import { Link } from "react-router";

const AboutPreview = () => {
    return ( <>
        <section className="rounded-lg mt-10 p-10 flex flex-col md:flex-row items-center gap-8 bg-gray-800">
             <img src='images/profile.jpg' alt='Profile' 
               className="h-40 w-40 rounded-full shadow-md border-4 border-blue-500 object-cover"/>

               <div>
                <h2 className="text-2xl font-bold text-grya-300">About Me</h2>
                <p className="text-gray-400 text-lg mb-4 max-w-4xl">
                    I am passionate Frontend Developer from the Computer Science background.
                </p>
                 <Link to={'/about'}
                className="inline-block text-blue-500 hover:text-blue-500 hover:underline">
                    Know More About Me
                </Link>
               </div>
               
               
        </section>
    </> );
}
 
export default AboutPreview;