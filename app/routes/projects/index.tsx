import type {Route} from './+types/index'
import type { Project, StrapiProject, StrapiResponse } from '~/types';
import ProjectCard from '~/components/ProjectCard';
import { useState } from 'react';
import Pagination from '~/components/Pagination';
import { AnimatePresence, motion } from 'framer-motion'; // it is a tool for animations

// Defining the [Server Data Loader]
// [When server rendering, loader is used for both 
// initial page loads and client navigations. 
// Client navigations call the loader through an automatic  
// fetch by React Router from the browser to your server.]
export async function loader({request}: Route.LoaderArgs):
Promise<{projects : Project[]}>{
    const res = await fetch(`${import.meta.env.VITE_API_URL}/projects?populate=*`);
    //here using the type which i have created in the types.ts
    const json:StrapiResponse<StrapiProject> = await res.json();
    
    const projects = json.data.map((item) => ({
        id: item.id,
        documentId : item.documentId,
        title: item.title,
        description: item.description,
        image: item.images?.url ? `${item.images.url}`:
        '/images/no-image.png',
        url: item.url,
        date: item.date,
        category: item.category,
        featured: item.featured
    }))

    console.log("typeof projects:", typeof projects);
    console.log("isArray?", Array.isArray(projects));
    console.log("projects value:", projects);


    return {projects} //destructing obj
}
//Getting Data From the loader
const ProjectsPage = ({loaderData}: Route.ComponentProps) => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const {projects} = loaderData as {projects : Project[]};
    const [currentPage,setCurrentPage] = useState(1);
    const projectsPerPage = 10;

    //Get unique category
    const categories = [
        'All',
        ...new Set(projects.map((project) => project.category ))
    ]
    
    //Filtered Projects
    const filteredProjects = selectedCategory === 'All'? projects : 
    projects.filter((project) => project.category === selectedCategory );

    //Calculate total Pages 
    const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
    
    //Get curretPages projects
    const indexOfLast = currentPage * projectsPerPage;
    const indexOfFirst = indexOfLast - projectsPerPage;
    const currentProjects = filteredProjects.slice(indexOfFirst, indexOfLast);


    return ( 
        <section>
            <h2 className="font-bold text-3xl my-4 px-6">🚀Projects</h2>
            <div className='flex flex-wrap gap-2 mb-8'>
                {categories.map((category) => (
                    <button key={category}
                    onClick={() => {
                        setSelectedCategory(category);
                        setCurrentPage(1)
                    }} className= {`px-4 py-3 rounded text-sm cursor-pointer transition font-bold hover:bg-blue-700 ${
                        selectedCategory === category ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'
                    }`}>
                        {category}
                    </button>
                ))}
            </div>

                {/*Declaring the animation from the framer-motion 
                for child tags we have to use (layout attribute )
                in parent tags we have to use "mode"*/}
            <AnimatePresence mode='wait'> 
                <motion.div layout className='grid sm:grid-cols-2 gap-6'>
                    {currentProjects.map((project) => (
                        <motion.div key={project.id} layout> 
                            <ProjectCard project={project}/>
                        </motion.div>
                    ))}
                 </motion.div>
            </AnimatePresence>


            <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage}/>
        </section>
     );
}
 
export default ProjectsPage;