interface CardProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
};
const Card = ({title, description, children}: CardProps) => {
  return (
    <div className="w-full flex justify-center mt-10">
      <div
        className="
          max-w-md w-full
          bg-[#111111]
          rounded-xl
          p-6
          border-t-4 border-red-600
          shadow-[0_-4px_25px_rgba(255,0,0,0.9)]
          transition-all duration-300
          hover:shadow-[0_-6px_35px_rgba(255,0,0,2)]

        "
      >
        <center><h3 className="text-white text-lg font-bold mb-5 mt-1">
          {title}
        </h3></center>

        {description && (
         <p className="text-gray-300 text-m">
          { description}
         </p>
        )}

        {children && (
          <div className="mt-4 text-gray-300 text-sm">
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;
