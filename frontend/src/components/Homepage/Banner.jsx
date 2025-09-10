import React from "react";

const Banner = () => {
  return (
    <div>
      <div className="justify-center items-center">
        <div className="hero bg-[#5bd6ec88] pb-3">
          <div className="hero-content flex-col lg:flex-row justify-between text-neutral-content">
            {/* Text part */}
            <div className="max-w-md justify-items-center sm:mr-8 text-[#340909a0] text-center lg:text-left">
              <h1 className="mb-5 text-xl sm:text-4xl font-bold">
                LOOKING FOR HOUSE IN{" "}
                <div className="font-extrabold text-[#b3831bd9]">
                  <em>"HEART OF THE CITY"</em>
                </div>
              </h1>
              <p className="mb-5 text-md sm:text-lg">
                Then take a deep breath and discover the best of Pushkar Prime
                with our comprehensive guide to local attractions, events, and
                experiences.
              </p>
             <div className="flex flex-col sm:flex-row gap-2 justify-center lg:justify-start">
               <button className="btn btn-primary hover:bg-[#0097B1] bg-[#43a8ba] hover:shadow-lg border-0 rounded-xl">
                <a href="/Brochure Design.pdf" download>
                  Download Brochure
                </a>
              </button>
               <button className="btn btn-primary hover:bg-[#0097B1] bg-[#43a8ba] hover:shadow-lg border-0 rounded-xl">
                <a href="#" > 
                  Enquire Now
                </a> 
              </button> 
              {/*Ayush you could enclose this button inside <Link/> component from react-router-dom to redirect to the form. 
                For form you could use useForm() hook.
              */}
               <button className="btn btn-primary hover:bg-[#0097B1] bg-[#43a8ba] hover:shadow-lg border-0 rounded-xl">
                <a href="#">
                  Book a Visit
                </a>
              </button>
             </div>
            </div>

            {/* Image part */}
            <div className="flex justify-end">
              <img
                src="../images/building-nobg.png"
                className=" rounded-lg"
                alt="Banner Image"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
