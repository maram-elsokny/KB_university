import {  faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

interface SearchBarProps {
  searchValue: string;
  setSearchValue: (value: string) => void;
}


const SearchBar = ({ searchValue, setSearchValue }: SearchBarProps) => {
  return (
    <div className="w-full min-w-xl mx-auto flex bg-[#1e4f8a83] hover:bg-[#1e4f8abb] border-2 border-[#142A49] rounded-4xl shadow-md py-2 overflow-hidden">
    

      {/* زر البحث */}
      <button className=" text-blue px-6  transition  ">
        <FontAwesomeIcon icon={faMagnifyingGlass} className='text-primary-950 hover:text-primary-400' size='2xl'/>
      </button>
        {/* حقل البحث */}
      <input
        type="text"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder="إبحث عن مقال أو سؤال هنا "
        dir="rtl"
        className="flex-grow py-3 focus:outline-none placeholder:text-primary-100 text-right px-7   "
      />

    </div>
  );
};

export default SearchBar;
