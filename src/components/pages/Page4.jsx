import Img from "../layout/Img";
import { crane1, crane2 as crane6, crane3 as crane5, crane4, khanCrane2 as crane2, crane6 as crane3 } from "../../assets/images";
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
            <Img image={crane1} sizes="(min-width: 768px) 480px, 100vw" className="md:w-[30rem] w-full p-5" alt="Crane project by SK Crane Services" />
          </div>
          <div>
            <Img image={crane2} sizes="(min-width: 768px) 480px, 100vw" className="h-[30rem] w-full p-5" alt="Crane project by SK Crane Services" />
          </div>
          <div>
            <Img image={crane3} sizes="(min-width: 768px) 480px, 100vw" className="md:w-[30rem] w-full p-5" alt="Crane project by SK Crane Services" />
          </div>
        </div>
        <div className="flex md:flex-row flex-col justify-center md:items-end items-center mb-10">
          <div>
            <Img image={crane4} sizes="(min-width: 768px) 480px, 100vw" className="md:w-[30rem] w-full p-5" alt="Crane project by SK Crane Services" />
          </div>
          <div>
            <Img image={crane5} sizes="(min-width: 768px) 480px, 100vw" className="h-[30rem] w-full p-5" alt="Crane project by SK Crane Services" />
          </div>
          <div>
            <Img image={crane6} sizes="(min-width: 768px) 480px, 100vw" className="md:w-[30rem] w-full p-5" alt="Crane project by SK Crane Services" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Page4;
