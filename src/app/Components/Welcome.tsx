import Image from "next/image";

const Welcome = () => {     
    return ( <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 lg:gap-50 p-5 md:p-10 lg:p-15 w-full bg-white text-black h-auto md:h-auto lg:h-screen">
        <div className="text-center self-center px-4 md:px-6 lg:px-0">
          <div className="text-2xl md:text-3xl lg:text-4xl font-bold font-sans">
            WELCOME TO
          </div>
          <h1 className="text-4xl font-bold md:text-6xl lg:text-8xl leading-[4.5rem] md:leading-[7rem] lg:leading-[10rem] text-teal-500 mt-4 md:mt-6 lg:mt-8 font-cinzel">
            SHANTI GROUPS
          </h1>
          <div className="text-base md:text-lg lg:text-xl font-semibold font-sans mt-6 md:mt-10 lg:mt-14 leading-6 md:leading-7 lg:leading-8">
            Your One-Stop Solution for{" "}
            <span className="text-lg md:text-xl lg:text-2xl font-bold text-teal-500">
              Comfort
            </span>
            ,{" "}
            <span className="text-lg md:text-xl lg:text-2xl font-bold text-teal-550">
              Hospitality
            </span>
            , and{" "}
            <span className="text-lg md:text-xl lg:text-2xl font-bold text-teal-500">
              Infrastructure
            </span>{" "}
            Needs
          </div>
        </div>
        <Image
          src="/logo.png"
          width={500}
          height={500}
          alt="Shanti Groups Logo"
          className="w-60 md:w-96 lg:w-[50rem]  mx-auto self-center"
        />
      </div>
    );
}
export default Welcome;  