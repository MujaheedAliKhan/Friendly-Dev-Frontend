import type React from "react";

//Declaring the type of props
type PaginationProps = {
    totalPages: number,
    currentPage: number,
    onPageChange: (page:number) => void // if the function is not return anything means we use [void]
};
//Using created type into the below function

const Pagination:React.FC<PaginationProps> = (
        {
            totalPages, 
            currentPage, 
            onPageChange
        }  
    ) => {
    if(totalPages <= 1 ) return null;
    //otherwise show the below return 
    return ( 
        <div className='flex justify-center gap-2 mt-10 font-bold'>
         {Array.from ({length: totalPages}, (_, idx) => (
            <button key={idx + 1} 
            className={`px-3 py-1 cursor-pointer rounded transition ${
                currentPage === idx + 1 ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'
            }`}
            onClick={() => onPageChange(idx + 1) }
            >
                {idx + 1}
            </button>
        ))}
       </div>
     );
}
 
export default Pagination;