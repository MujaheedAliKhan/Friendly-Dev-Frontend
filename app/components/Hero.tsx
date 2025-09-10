import { Link } from "react-router";

type HeroProps = {
    name?: string,
    text?: string,
}
const Hero: React.FC<HeroProps> = (
    {
        name = '[NAME]',
        text = 'I build friendly web experience and help others become confident, modern developers' }) => {
    return ( 
        <header className="text-center py-20 px-4 bg-gray-900 text-white transition-colors duration-300">
            <h2 className="text-4xl font-bold md-4">
                I'm a {name} 🖖
            </h2>
            <p className="mb-6 mt-6 max-w-2xl mx-auto text-lg text-gray-300 ">
                {text} 
            </p>
            <div className="flex justify-center gap-6">
                <Link to={'/projects'}
                className="bg-blue-700 font-bold py-3 px-6 rounded-lg hover:bg-blue-900 transition"
                >View Projects</Link>
                <Link to={'/contact'}
                className="border border-blue-700 font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition"
                >Contact Me</Link>
            </div>
        </header>
     );
}
 
export default Hero;