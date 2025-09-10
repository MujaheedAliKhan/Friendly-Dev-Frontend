import type { Route } from "./+types/details";
import type { Project, StrapiProject, StrapiResponse } from "~/types";
import { Link } from "react-router";
import { FaArrowLeft } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";

export async function loader ({request, params}: Route.LoaderArgs):Promise<Project>{
    const { id } = params;                                   // it gets the single project from the strapi
    const res = await fetch (`${import.meta.env.VITE_API_URL}/projects?filters[documentId][$eq]=${id}&populate=*`);

    if (!res.ok) throw new Response ('Project not found', {status : 404});

    const json: StrapiResponse<StrapiProject> = await res.json();
    const item = json.data[0];


    const project: Project = {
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
    }
    return project;
}

// export function HydrateFallback(){
//     return <>Loading...</>
// }

const ProjectDetailsPage = ({loaderData}: Route.ComponentProps) => {
    const project = loaderData;
    console.log(project);
    return ( 
        <>
            <Link to={'/projects'} className="flex items-center text-blue-400 hover:text-blue-500">
                <FaArrowLeft className="mr-2"/> Back To Projects
            </Link>

            <div className="grid gap-8 md:grid-cols-2 items-start mt-4">
                <div>
                    <img src={project.image} alt={project.title} 
                    className="rounded-lg border border-gray-500 w-full shadow-md"/>
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-blue-400">{project.title}</h1>
                    <p className="text-gray-300 text-sm mt-2">{new Date(project.date).toLocaleDateString()} - {project.category} </p>
                    <p className="text-white mt-2">{project.description}</p>
                    <a className="inline-block mt-4 text-white bg-blue-400 px-6 py-3 hover:bg-blue-700 font-bold rounded-lg transition"  
                    href={project.url} target="_blank"> View Live Site →</a>
                </div>
            </div>
        </>
     );
}
 
export default ProjectDetailsPage
;