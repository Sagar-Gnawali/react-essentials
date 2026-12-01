import reactEssen from "@/assets/react-essentials-.jpeg";
import { getRandomInt } from "@/utils";

const reactDescriptions = ['Fundamentals','Cruical','Core','Advanced','Expert','Mastery'];

export default function Header() {
    const description = reactDescriptions[getRandomInt(5)];
  return (
    <div>
      <header>
        <div className="  h-full w-full overflow-hidden rounded-lg">
          <img
            src={reactEssen}
            className=" object-cover"
            alt="React essentials"
          />
        </div>
      </header>
      <div className="flex text-white items-center justify-center flex-col">
      <p className="text-2xl my-5 font-semibold text-center">
        {description} React concepts need for almost any app you are going to
        build.
      </p>
    </div>
     </div>
  );
}
