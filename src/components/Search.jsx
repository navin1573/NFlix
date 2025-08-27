import react from 'react';
import scIcon from '../assets/sc.svg';
const Search = ({ searchTerm, setSearchTerm }) => {
   return (
      <div className='search' >
         <div className='flex gap-2 justify-evenly p-1 text-xl align-middle  my-5 border rounded-2xl bg-[rgba(255,255,255,0.3)] border-[rgba(255,255,255,0.3)]'>
            <img src={scIcon} alt="Search" />
            <input className='p-[5px] focus:outline-0 '
            type='text'
            placeholder=''
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value) }
            />
          </div>
      </div>
   );
};

export default Search;
