import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
// import { questionData } from "../data/questionData";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCaretLeft,
  faCircleInfo,
  faFaceFrown,
  faFaceLaughBeam,
  faFaceMeh,
  faHeadset,
  faQuestion,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFaceFrown as sadIcon,
  faFaceLaughBeam as happyIcon,
  faFaceMeh as neutralIcon,
} from "@fortawesome/free-regular-svg-icons";

import RelatedQuestion from "../components/RelatedQuestion";
import CTA from "../components/CTA";
import { useEffect, useState } from "react";
// import getQandA from '../api/repositories/index'
import { useQandAQuery } from "../api/queries/index";
import type QandAItem from '../types/index'

const DocumentPage = () => {
  const { id } = useParams();

  const [rating, setRating] = useState<"happy" | "neutral" | "sad">();
  const { data: QandA,isLoading } = useQandAQuery();

  // نلقوا السؤال اللي يطابق الـ id
  const data = QandA?.find(
    (item: QandAItem) => item.id === id
  );

  useEffect(() => {
    window.scrollTo(0, 0); // ترجع الصفحة للأعلى
    if (QandA) {
      console.log("QandA data:", QandA);
    }
  }, [QandA]);

  return (
    <div>
      <Navbar />
      <div className="flex flex-col justify-center items-center">
        <div className="flex flex-row-reverse min-w-screen min-h-screen overflow-x-hidden">
          {/* حطينا dir="rtl" باش الكلام يكون من اليمين لليسار */}
          <div
            dir="rtl"
            className="flex flex-col w-[75%]  justify-start items-start gap-5 px-7 text-right"
          >
             {isLoading ? (
              // 🔹 Skeleton Loading
              <div className="flex flex-col items-start mt-10 animate-pulse w-full" data-testid="skeletons">
                {/* question skeleton */}
                <div className="w-full flex flex-row items-center my-10 gap-5">
                  <div className="h-12 w-12 bg-gray-300 rounded-full"></div>
                  <div className="h-10 w-2/3 bg-gray-300 rounded"></div>
                </div>

                {/* answer skeleton */}
                <div className="space-y-4 w-full">
                  <div className="h-6 bg-gray-300 rounded w-5/6"></div>
                  <div className="h-6 bg-gray-300 rounded w-4/6"></div>
                  <div className="h-6 bg-gray-300 rounded w-3/6"></div>
                </div>

                {/* note skeleton */}
                <div className="w-full bg-gray-200 rounded-lg p-5 mt-10 space-y-3">
                  <div className="h-6 w-1/3 bg-gray-300 rounded"></div>
                  <div className="h-4 w-2/3 bg-gray-300 rounded"></div>
                  <div className="h-4 w-1/2 bg-gray-300 rounded"></div>
                </div>
              </div>
            ) :data ? (
              <div className="flex flex-col items-start mt-10">
                
                {/* question title */}
                  <div className="w-full flex flex-row items-center my-10 gap-5">
                  <div className="border-4 border-secondry-300 p-1 rounded-full">
                    <FontAwesomeIcon
                      icon={faQuestion}
                      size="xl"
                      className="text-secondry-300"
                    />
                  </div>
                  <h1 className="text-5xl text-primary-900">{data.question}</h1>
                </div>

                {/* answer */}
                <h2 className="text-2xl">
                  {data.beforeAnswer
                    .split("\n")
                    .map((before: string, index: number) => (
                      <p key={index} className="text-3xl text-primary-950 mb-5">
                        {before}
                      </p>
                    ))}
                </h2>
                <ul className="list-decimal pr-6 my-8 space-y-2">
                  {data.steps.split("\n").map((step: string, index: number) => (
                    <li key={index} className="text-2xl text-primary-950">
                      {step}
                    </li>
                  ))}
                </ul>

                {/* note */}
                <div className="bg-secondry-100 px-3 py-2 rounded-lg border-l-4 border-secondry-300 my-7 shadow-md ">
                  <div className="flex gap-2 items-center mb-2">
                    <FontAwesomeIcon
                      icon={faCircleInfo}
                      size="xl"
                      className="text-primary-900"
                    />
                    <h2 className="text-primary-950 text-3xl">ملاحظة</h2>
                  </div>
                  {data.note.split("\n").map((notes: string, index: number) => (
                    <p key={index} className="text-xl text-primary-950 mb-2">
                      {notes}
                    </p>
                  ))}
                </div>
                

                {/* rating section */}
                <div className="w-full flex justify-end items-center">
                  <div className="flex flex-col items-center my-7 py-2 px-5 gap-5 w-[50%] border-2 border-primary-900 rounded-xl shadow-md hover:bg-secondry-100 hover:scale-105 duration-300 ">
                    <span className="text-2xl">تقييمك للإجابة !</span>
                    <div className="flex justify-around items-center gap-5 pb-2">
                      <FontAwesomeIcon
                        data-testid="happy-icon"
                        size="2xl"
                        icon={rating === "happy" ? faFaceLaughBeam : happyIcon}
                        className={`text-green-600 cursor-pointer ${
                          rating === "happy" ? "scale-150" : ""
                        }`}
                        onClick={() => setRating("happy")}
                      />
                      <FontAwesomeIcon
                        data-testid="natural-icon"
                        size="2xl"
                        icon={rating === "neutral" ? faFaceMeh : neutralIcon}
                        className={`text-yellow-600 cursor-pointer ${
                          rating === "neutral" ? "scale-150" : ""
                        }`}
                        onClick={() => setRating("neutral")}
                      />
                      <FontAwesomeIcon
                        size="2xl"
                        data-testid="sad-icon"
                        icon={rating === "sad" ? faFaceFrown : sadIcon}
                        className={`text-gray-400 cursor-pointer ${
                          rating === "sad" ? "scale-150 " : ""
                        }`}
                        onClick={() => setRating("sad")}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <h1 className="text-2xl font-bold mb-2">السؤال غير موجود 🚫</h1>
            )}
          </div>

          <div className="flex flex-col w-[25%] justify-start items-start gap-5 rounded-md shadow-md ">
            <div className="w-full flex flex-row-reverse items-center gap-1 px-5 py-10">
              <FontAwesomeIcon
                icon={faCaretLeft}
                size="lg"
                className="text-primary-800"
              />
              <h1 className="text-2xl text-primary-900">مواضيع ذات صلة</h1>
            </div>
            {/* relate questions */}
            <div
              dir="rtl"
              className="flex flex-col w-full justify-start items-start px-5"
            >
              {QandA?.filter((q:QandAItem) => q.id !== id).map((item) => (
                <RelatedQuestion
                  key={item.id}
                  id={item.id}
                  question={item.question}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="w-[65%] flex justify-center items-center my-10 px-20 ">
          <div className="w-full flex flex-col justify-center items-center rounded-lg shadow-md bg-secondry-100 px-10 py-7 gap-5">
            <h2 className="text-2xl text-primary-950">
              هل مازلت تحتاح للمساعدة ؟
            </h2>
            <CTA
              title="تواصل مع الدعم"
              color="bg-primary-900 hover:bg-primary-800"
            >
              <FontAwesomeIcon
                icon={faHeadset}
                size="sm"
                className="text-primary-100"
              />
            </CTA>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default DocumentPage;
