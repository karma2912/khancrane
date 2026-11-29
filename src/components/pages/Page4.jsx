import crane1 from "./crane1.jpg";
import crane6 from "./crane2.jpg";
import crane5 from "./crane3.jpg";
import crane4 from "./crane4.jpg";
import crane2 from "./khanCrane2.jpg";
import crane3 from "./crane6.jpg";
const Page4 = () => {
  return (
    <>
      <div className="min-h-[48rem] w-full bg-gray-100 flex flex-col justify-center items-center">
        <div className="md:text-center text-start">
          <div className="relative flex flex-col justify-center ">
            <div className="text-base pt-20 pl-6">
              CRANE PROJECTS
              <div className="pt-6 gap-5">
                <div className="text-5xl font-bold flex gap-5">
                  <div className="w-1 bg-yellow-500"></div><h2>OUR RECENT PROJECTS</h2>
                </div>
              </div>
              <div className="text-base pt-4">
                Serving Kandivali and all of Mumbai since 2011. Here{" "}
                <br />
                are a few of our projects and work sites.
              </div>
            </div>
            <div className="pt-10"></div>
          </div>
        </div>
        <div className="flex md:flex-row flex-col justify-center md:items-start items-center">
          <div>
            <img src={crane1} className="md:w-[30rem] w-full p-5" alt="Crane project by SK Crane Services" loading="lazy" />
          </div>
          <div>
            <img src={crane2} className="h-[30rem] w-full p-5" alt="Crane project by SK Crane Services" loading="lazy" />
          </div>
          <div>
            <img src={crane3} className="md:w-[30rem] w-full p-5" alt="Crane project by SK Crane Services" loading="lazy" />
          </div>
        </div>
        <div className="flex md:flex-row flex-col justify-center md:items-end items-center mb-10">
          <div>
            <img src={crane4} className="md:w-[30rem] w-full p-5" alt="Crane project by SK Crane Services" loading="lazy" />
          </div>
          <div>
            <img src={crane5} className="h-[30rem] w-full p-5" alt="Crane project by SK Crane Services" loading="lazy" />
          </div>
          <div>
            <img src={crane6} className="md:w-[30rem] w-full p-5" alt="Crane project by SK Crane Services" loading="lazy" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Page4;
