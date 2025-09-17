import { faCaretLeft, faUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";


interface QuestionBarProps {
  question:string;
  id: string;
}

const  QuestionBar =({question,id}:QuestionBarProps)=> {
  return (
    <Link to={`/document/${id}`} className="w-full flex justify-center items-center">
    <div className="flex justify-between w-[55%] bg-white hover:bg-primary-50 cursor-pointer py-4 px-6 rounded-lg border border-primary-400 shadow-md group">
      <FontAwesomeIcon icon={faUpRightFromSquare} size="lg" className="text-primary-900 group-hover:text-secondry-400" />
      <div className="flex gap-5">
      <h2 className="text-2xl text-primary-950">{question}</h2>
      <FontAwesomeIcon icon={faCaretLeft} size="lg" /> 
      </div>
    </div>
    </Link>
  )}

export default QuestionBar;
