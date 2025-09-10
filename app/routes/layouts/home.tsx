import { Outlet } from "react-router";
import Hero from "~/components/Hero";

const HomeLayout = () => {
    return (
        <>
        <Hero name="Mujaheed"/>
        <section className="max-w-6xl mx-auto px-6 my-8">
            <Outlet /> 
            {/* It renders the child of the parent layout  */}
        </section>
        </>
    );
}

export default HomeLayout;