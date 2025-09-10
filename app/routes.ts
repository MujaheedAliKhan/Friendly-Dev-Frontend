import { type RouteConfig, index, route, layout} from "@react-router/dev/routes";

export default [
    // This is way to declare the path in a individual way
    layout('./routes/layouts/home.tsx', [index('routes/home/index.tsx')]),
    layout('./routes/layouts/main.tsx', [
        route('about', './routes/about/index.tsx'),
        route('contact', './routes/contact/index.tsx'),
        route('projects', './routes/projects/index.tsx'),
        route('projects/:id', './routes/projects/details.tsx'),
        route('blog', './routes/blog/index.tsx'),
        route('blog/:slug', './routes/blog/detailsPage.tsx'),

        route('*', './routes/errors/not-found.tsx')
    ])
] satisfies RouteConfig;

