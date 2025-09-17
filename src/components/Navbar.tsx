import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="h-[72px] bg-primary-950 text-secondry-300 p-4 flex justify-between items-center">
      <div className="flex justify-between items-center gap-8">
        <Link to={"https://uot.edu.ly/"}>
          <h1 className="text-4xl text-secondry-200 cursor-pointer">
            جامعة طرابلس
          </h1>
        </Link>
        <ul className="flex gap-10 justify-between items-center text-2xl">
          <Link
            to={"https://uot.edu.ly/index.php#About"}
            className="hover:text-secondry-400 cursor-pointer group">
            عن الجامعة
            <hr className="hidden group-hover:block mt-2" />
          </Link>
          <Link to={""} className="hover:text-secondry-400 group cursor-pointer">
            الدعم
            <hr className="hidden group-hover:block mt-2" />
          </Link>
          <Link to={"/"} className="hover:text-secondry-400 group cursor-pointer">
            الرئيسية
            <hr className="hidden group-hover:block mt-2" />
          </Link>
        </ul>
      </div>
      <div className="flex items-center gap-3 px-5">
        <img src="/src/assets/icon.svg" alt="logo" className="h-15" />
      </div>
    </nav>
  );
};

export default Navbar;
