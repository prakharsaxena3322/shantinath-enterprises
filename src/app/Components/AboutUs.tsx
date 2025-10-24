import {
    FaHome,
    FaTools,
    FaMapMarkerAlt,
    FaStar,
    FaSmile,
    FaMedal,
    FaLightbulb,
    FaStore,
  } from "react-icons/fa";
  
  const AboutUs = () => {
    return (
      <div className="flex flex-col items-center bg-white text-black min-h-screen p-8">
   
        <div className="p-5 rounded-2xl shadow-2xl w-full mb-20 max-w-7xl">
          <h1 className="text-5xl text-teal-500 text-center leading-tight font-bold mb-1 px-5">
            About Us
          </h1>
          <p className="text-lg font-medium font-sans leading-relaxed text-center bg-white p-5 rounded-lg shadow-sm max-w-5xl mx-auto">
            Shanti Groups is a leading provider of home décor, construction, and
            procurement solutions in Rajasthan, committed to top-quality services
            and customer satisfaction. We leverage our skilled workforce and
            strategic locations to deliver exceptional results.
          </p>
        </div>
  
        <h2 className="text-5xl font-bold text-teal-500 mb-10">Key Points</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-7xl">
          {infoPoints.map((point) => (
            <InfoCard
              key={point.title}
              title={point.title}
              description={point.description}
              Icon={point.Icon}
            />
          ))}
        </div>
      </div>
    );
  };
  
  const infoPoints = [
    {
      title: "Premier Provider",
      description: "Leading in home décor and construction.",
      Icon: FaHome,
    },
    {
      title: "Skilled Workforce",
      description: "Employing qualified staff and labor.",
      Icon: FaTools,
    },
    {
      title: "Strategic Locations",
      description: "Offices and showrooms across Rajasthan.",
      Icon: FaMapMarkerAlt,
    },
    {
      title: "Commitment to Quality",
      description: "Top-quality products at competitive rates.",
      Icon: FaStar,
    },
    {
      title: "Customer Satisfaction",
      description: "Ensuring satisfaction with every interaction.",
      Icon: FaSmile,
    },
    {
      title: "Extensive Experience",
      description: "Expertise in large-scale projects.",
      Icon: FaMedal,
    },
    {
      title: "Innovation",
      description: "Synonymous with innovation and service.",
      Icon: FaLightbulb,
    },
    {
      title: "Direct Consumer Service",
      description: "Quality home appliances and décor to consumers.",
      Icon: FaStore,
    },
  ];
  
  interface InfoCardProps {
    title: string;
    description: string;
    Icon: React.ComponentType;
  }
  
  const InfoCard = ({ title, description, Icon }: InfoCardProps) => {
    return (
      <div className="p-6 border border-gray-300 rounded-xl shadow-md transition-transform transform hover:scale-105 hover:shadow-lg">
        <div className="flex items-center justify-center mb-4 text-teal-500 text-4xl">
          <Icon />
        </div>
        <h4 className="text-lg font-bold text-black mb-2 text-center">{title}</h4>
        <p className="text-sm text-gray-600 text-center">{description}</p>
      </div>
    );
  };
  
  export default AboutUs;
  