import Banner from "../components/Homepage/Banner";
import ProjectOverview from "../components/Homepage/ProjectOverview";


 
const Homepage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Banner />
      <ProjectOverview />
    </div>
  );
};

export default Homepage;
