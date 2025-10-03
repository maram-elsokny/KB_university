import SearchBar from "./searchBar";

interface Props {
  searchValue: string;
  setSearchValue: (value: string) => void;

}


const HeroSection = ({ searchValue, setSearchValue, }: Props) => {
  return (
    <section
      className="relative bg-cover bg-center h-[500px] w-full flex items-center justify-center" 
      style={{ backgroundImage: "url('/grid1.jpg')", }}
    >
      {/* Overlay نصف شفاف */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-75"></div>

      {/* المحتوى */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-8 space-y-6">
        <h2 className="text-4xl font-extrabold text-white">
          أهلا بك في قاعدة المعرفة لجامعة طرابلس
        </h2>

        {/* Search bar داخل الهيرو */}
        <div className="w-full max-w-xl">
          <SearchBar searchValue={searchValue} setSearchValue={setSearchValue} />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
