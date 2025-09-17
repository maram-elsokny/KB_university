import { faSquareFacebook } from "@fortawesome/free-brands-svg-icons";
import { faHeadset, faHouse } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white text-primary-900 py-5">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row-reverse justify-between items-center gap-4">
        {/* اللوجو أو اسم المنصة */}
        <Link to={"https://uot.edu.ly/"}>
          {" "}
          <img
            src="/src/assets/uot-typo.svg"
            alt="university"
            className="w-25 cursor-pointer"
          />
        </Link>
        {/* روابط سريعة */}
        <nav className="flex flex-row-reverse gap-6">
          <div className="flex items-center gap-1">
            <Link to={"/"} className="hover:text-gray-300">
              الرئيسية
            </Link>
            <FontAwesomeIcon
              icon={faHouse}
              size="xs"
              className="text-secondry-300"
            />
          </div>
          <div className="flex items-center gap-1">
            <Link
              to={"https://www.facebook.com/uot.edu.ly"}
              className="hover:text-gray-300"
            >
              فيسبوك
            </Link>
            <FontAwesomeIcon
              icon={faSquareFacebook}
              size="xs"
              className="text-secondry-300"
            />
          </div>
          <div className="flex items-center gap-1">
            <Link to={"/"} className="hover:text-gray-300">
              تواصل معنا
            </Link>
            <FontAwesomeIcon
              icon={faHeadset}
              size="xs"
              className="text-secondry-300"
            />
          </div>
        </nav>

        {/* الحقوق */}
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} جميع الحقوق محفوظة
        </p>
        <img src="/src/assets/icon.svg" alt="university" className="w-15" />
      </div>
    </footer>
  );
};

export default Footer;
