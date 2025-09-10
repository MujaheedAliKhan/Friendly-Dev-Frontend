type postFilterProps = {
    searchQuery : string;
    onSearchChange: (value: string) => void
}

const PostFilter = ({searchQuery, onSearchChange} : postFilterProps) => {
    return ( 
        <div className="mb-6">
            <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Posts..."
                className="w-full px-3 py-2 border border-gray-700 rounded-lg text-white
                focus:outline-none focus: ring-2 focus:ring-blue-500"
            />
        </div>
     );
}
 
export default PostFilter;