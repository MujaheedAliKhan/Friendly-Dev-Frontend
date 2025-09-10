import type {Route} from './+types';
// import { Form } from "react-router";

// // This is declaring actions in server side (info more about in React-Router-Docs)
// export async function action ({request}: Route.ActionArgs){
//     const formData = await request.formData();
//     const name = formData.get('name') as string;    
//     const email = formData.get('email') as string;
//     const subject = formData.get('subject') as string;
//     const message = formData.get('message') as string;

//     // Declaring errors in the typescript
//     const errors:Record<string, string > = {}; 

//     if(!name) errors.name = 'Name is Required'
//     if(!email){ 
//         errors.email = "Email is Required"
//     } else if(!/^[^\s@] + @[^\s@]+\.[^\s@] + $/.test(email)){
//         errors.email = 'Invalid Email'
//     }
//     if(!subject) errors.subject = 'Subject is Required';
//     if(!message) errors.message = 'Message is Required'

//     if(Object.keys(errors).length > 0){
//         return {errors};
//     }

//     const data = {
//         name,
//         email,
//         subject,
//         message
//     };
//     return {message: 'Form submitted successfully', data};
// }

const ContactPage = ({actionData}: Route.ComponentProps) => {
    // const errors = actionData?.errors || {};
    return ( 
        <div className="max-w-3xl mx-auto mt-12 px-6 py-8 bg-gray-900 rounded-lg">
            <h2 className="font-bold text-4xl text-center mb-4">📞Contact Me</h2>
            {/* {actionData?.message ? (
                <p className="text-center mb-4 rounded-lg bg-green-500 text-white p-3">{actionData.message}</p>
            ) : null}
            using of acitons in return */}
            <form method="post" action="https://formspree.io/f/xovnrjlw" className="space-y-6">
                <div>
                    <label htmlFor="name"
                    className="block text-sm font-medium
                    text-gray-300">Full Name</label>
                    <input 
                    type="text"
                    id="name"
                    name="name"
                    className="font-bold w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-grya-800
                    text-gray-100"
                    />
                    {/* {errors.name && (
                        <p className="text-red-400 text-sm mt-1">
                            {errors.name}
                        </p>
                    )} */}
                </div>
                <div>
                    <label htmlFor="email"
                    className="block text-sm font-bold 
                    text-gray-300">Email</label>
                    <input 
                    type="text"
                    id="email"
                    name="email"
                    className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-grya-800
                    text-gray-100"
                    />
                     {/* {errors.email && (
                        <p className="text-red-400 text-sm mt-1">
                            {errors.email}
                        </p>
                    )} */}
                </div>
                <div>
                    <label htmlFor="subject"
                    className="block text-sm font-bold
                    text-gray-300">Subject</label>
                    <input 
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-grya-800
                    text-gray-100"
                    />
                     {/* {errors.subject && (
                        <p className="text-red-400 text-sm mt-1">
                            {errors.subject}
                        </p>
                    )} */}
                </div>
                 <div>
                    <label htmlFor="message"
                    className="block text-sm font-bold
                    text-gray-300">Message</label>
                    <textarea
                    id="message"
                    name="message"
                    className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-lg bg-grya-800
                    text-gray-100"
                    />
                     {/* {errors.message && (
                        <p className="text-red-400 text-sm mt-1">
                            {errors.message}
                        </p>
                    )} */}
                </div>
                <button className="w-full text-white font-bold bg-blue-600 py-3 rounded-lg transition hover:bg-blue-800
                shadow-md cursor-pointer">
                    Send Message
                </button>
            </form>
        </div>
     );
}
 
export default ContactPage;