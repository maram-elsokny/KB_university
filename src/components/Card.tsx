interface CardProps {
  title: string;
  description: string;
  type: string;
  children?: React.ReactNode;
}

const Card = ({ title, description, type,children }: CardProps) => {
  return (
    <div className="w-65 bg-primary-900 shadow-md rounded-xl py-5 px-4 flex flex-col justify-between items-center gap-6 hover:shadow-2xl  transition">

    <div 
      className=" flex flex-col items-end text-right " 
      dir="rtl"
    >
      <div className="flex justify-center w-full">
        <h3 className="text-3xl mb-2 text-secondry-200 font-bold">{title}</h3>
      </div>
      <p className="text-xl text-secondry-100">
        مرحباً بك في مركز المعرفة الخاص بـ {type}، هنا يمكنك أن تجد:
      </p>
      <p className="text-xl text-secondry-100">{description}</p>
    </div>
         {children}
      </div>
  );
}

export default Card;
