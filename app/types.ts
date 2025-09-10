export type Project = {
    id: string,
    title: string,
    description: string,
    image: string,
    documentId: string,
    url: string,
    date: string,
    category: string,
    featured : boolean
}

export type Post = {
    id: string,
    slug: string,
    title: string,
    body: string,
    excerpt: string,
    date: string,
    image:string
}

export type StrapiResponse<T> ={
    data:T[]
};

export type StrapiProject = {
    id: string,
    documentId: string,
    title: string,
    description: string,
    images?: {
        url:string,
        formats?:{
            thumbnail?:{url: string},
            small?:{url: string},
            medium?:{url: string},
            large?:{url: string},
        }
    },
    url: string,
    date: string,
    category: string,
    featured : boolean
}

export type StrapiPosts = {
    id: string,
    title: string,
    slug: string,
    excerpt:string,
    date: string,
    body: string,
    image?: {
        url:string,
        formats?:{
            thumbnail?:{url: string},
            small?:{url: string},
            medium?:{url: string},
            large?:{url: string},
        }
    }
}