import React from "react";
import { FaLocationDot, FaPersonWalking } from "react-icons/fa6";
import { PiBuildingApartmentBold, PiSecurityCameraFill } from "react-icons/pi";
const ProjectOverview = () => {
  const keyHighlights = [
    {
      title: "Prime Location",
      description:
        "Situated in the heart of Pune, ensuring easy access to key areas.",
      icon: <FaLocationDot size={50} />,
    },
    {
      title: "Security Features",
      description: "24/7 security and surveillance for peace of mind.",
      icon: <PiSecurityCameraFill size={50} />,
    },

    {
      title: "High-Quality Construction",
      description:
        "Built with premium materials ensuring durability and longevity.",
      icon: <PiBuildingApartmentBold size={50} />,
    },
    {
      title: "Proximity to Schools and Hospitals",
      description: "Convenient access to essential services.",
      icon: <FaPersonWalking size={50} />,
    },
  ];

  /* 1) Structure - RCC Framed Structure
2) Internal & External Brick Work - AAC Block walls,
150mm for External & 100mm For Internal.
3) External Plaster - Sand Faced Plaster
4) Internal Plaster - Gypsum Finished Plaster
STRUCTURAL
1) Main entry door & Flush door with both
sides laminate and Bedroom door in oil
paint.
2) Washroom & WC Doors in Solid PVC with frame.
3) Aluminium Sliding windows in Powder Coating
with Mosquito Mesh.
1) External painting in ACE paint and Internal
will be OBD paint
1) 600mm X 600mm vitrified tiles for all rooms
flooring and for Washroom and WC will be
antiskid tiles.
2) Dado tiles of size 450mm X 300mm in Kitchen,
Washroom and WC.
1) Kitchen Platform in Granite with SS sink.
2) Dado tiles of size 450mm X 300mm in Kitchen.
*/

  return (
    <div className="bg-[#5bd6ec88] py-6">
      <div>
        <div className="flex items-center my-6">
          <hr className="flex-grow border-t ml-24 border-[#340909a0]" />
          <h1 className="px-4 text-3xl font-bold text-center text-[#340909a0] whitespace-nowrap">
            Project Overview
          </h1>
          <hr className="flex-grow border-t mr-24 border-[#340909a0]" />
        </div>
      </div>
      <div className="container mx-auto flex flex-col lg:flex-row justify-center items-start gap-8 px-4 sm:items-center">
        {/* Project Description */}

        <div className="max-w-md text-[#340909a0] text-center lg:text-left ">
          <p>
            Pushkar Prime is an elegant residential project nestled in the heart
            of Pune at Rasta Peth. Designed with modern architecture and
            thoughtful amenities, Pushkar Prime promises a harmonious blend of
            comfort and style for urban families.
          </p>
        </div>

        {/* Project Highlights */}
        <div className="max-w-md text-[#340909a0] text-center lg:text-left">
          <h1 className="text-2xl font-bold mb-4">
            Key Highlights of Our Project
          </h1>
          <ul className="list-none list-inside text-left">
            {keyHighlights.map((highlight, index) => (
              <li key={index} className="flex items-start gap-2 mb-2">
                <span className="text-[#0097B1]">{highlight.icon}</span>
                <div>
                  <strong>{highlight.title}:</strong> {highlight.description}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProjectOverview;
