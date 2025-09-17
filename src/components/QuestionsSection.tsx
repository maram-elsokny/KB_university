import QuestionBar from "./QuestionBar";
import { questionData } from "../data/questionData";

interface QuestionBarProps {
  searchValue: string;
}

const QuestionsSection = ({ searchValue }: QuestionBarProps) => {
  const filteredQuestions = questionData.filter((q) =>
    q.question.includes(searchValue)
  );

  return (
    <div className="flex flex-col bg-secondry-100 justify-center items-center pt-5 pb-7 gap-5">
      <div className="flex flex-col w-full justify-center items-center">
        <span className="text-3xl"> هنا ستجد </span>
        <span className="text-2xl"> الأسئلة الأكثر شيوعاً</span>
      </div>

      <div className="w-full p-6 space-y-4">
        {filteredQuestions.length > 0 ? (
          filteredQuestions.map((item) => (
            <QuestionBar key={item.id} id={item.id} question={item.question} />
          ))
        ) : (
          <p className="text-gray-600 text-center">لا يوجد نتائج متطابقة !!  </p>
        )}
      </div>
    </div>
  );
};

export default QuestionsSection;
