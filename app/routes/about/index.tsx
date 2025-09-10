import { li } from "framer-motion/m";

const AboutPage = () => {
    return ( 
        <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900">
         {/* Intro */}
            <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
               <img src='images/profile.jpg' alt='Profile' 
               className="h-40 w-40 rounded-full shadow-md border-4 border-blue-500 object-cover"/>

            <div>
               <h1 className="font-bold text-3xl my-6"> I'm a Mujaheed 🖖</h1>
               <p className="text-gray-300 text-lg">
                  Motivated Computer Science graduate with Frontend Development skills html, css,Javascript and Reactjs. Passionate about creating responsive, user-friendly web application.
               </p>
            </div>  
            </div>
            {/* Bio Section */}
            <div>
               <h2 className="text-2xl text-white font-bold mb-4">My Misson</h2>
               <p className="text-gray-300 leading-relaxed mb-4">
                  Seeing an entry level Frontend Developer role to contribute and grow in a dynamic team.
               </p>
            </div>
            {/* Tech Stack */}
            <h2 className="text-2xl text-white font-bold mb-4">Tech I Use🚀</h2>
            <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
               {[
                  'Html',
                  'Css',
                  'Javascript',
                  'ReactJS',
                  'GitHub',
                  'Git',
                  'Windows OS'
               ].map((tech) => (
                  <li key={tech} className="bg-gray-700 px-3 py-1 rounded-md">
                     {tech}
                  </li>
               ))}
            </ul>
         </div>
     );
}
 
export default AboutPage;