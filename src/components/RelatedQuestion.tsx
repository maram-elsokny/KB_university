import { faUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

interface RelatedQuestionProps {
  question: string;
  id: string;
}

const RelatedQuestion = ({ question,id }: RelatedQuestionProps) => {
  return (
    <Link to={`/document/${id}`} className="w-full flex justify-center items-center">
 <div
      dir="rtl"
      className="flex flex-col justify-between w-full cursor-pointer rounded-lg group mb-3"
    >
      <div className="w-full flex text-right justify-between px-3 py-2">
        <h2 className="text-xl pb-5 ">{question}</h2>
      <FontAwesomeIcon
        icon={faUpRightFromSquare}
        size="lg"
        className="text-primary-900 group-hover:text-secondry-400"
      />
      </div>
        <hr className="w-full text-primary-200" />
      
    </div>
    </Link>
   
  );
};

export default RelatedQuestion;
