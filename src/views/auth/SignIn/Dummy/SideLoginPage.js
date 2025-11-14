import React from "react";
import { Avatar } from "components/ui";
import LoginText from "./LoginText";
import img_1 from "../Images/login_side_img.png";
import img_2 from "../Images/login_side_img_2.png";
import graduate_cap from "../Images/graduate_cap.png";

const SideLoginPage = () => {
  return (
    <div className="grid lg:grid-cols-2 h-full p-16">
      {/* <div 
				className="relative bg-no-repeat rounded-tl-xl rounded-bl-xl bg-cover py-6 px-16 flex-col justify-between hidden lg:flex" 
				style={{backgroundImage: `url(${img_2})`}}
			>
			


				<div >
					<div className="mb-6 flex items-center gap-4">
						<Avatar className="border-2 border-white" shape="circle" src="/img/avatars/thumb-10.jpg" />
						<div className="text-white">
							<div className="font-semibold text-base">Brittany Hale</div>
							<span className="opacity-80">CTO, Onward</span>
						</div>
					</div>
					<p className="text-lg text-white opacity-80">Elstar comes with a complete set of UI components crafted with Tailwind CSS, it fulfilled most of the use case to create modern and beautiful UI and application</p>
				</div>
				<span className="text-white">Copyright  &copy;  {`${new Date().getFullYear()}`} <span className="font-semibold">{""}</span> </span>
			</div> */}

      <div className="relative">
        <div className="w-full h-full">
          <img src={img_2} alt="image_2" className="w-full h-full" />
        </div>
        <div className="absolute top-0 left-0 z-10 w-full h-full">
          <img src={img_1} alt="image_1" className="w-full h-full" />
        </div>
        <div className="absolute top-0 left-0 z-10 w-full h-full flex flex-col items-center justify-center">
          <img src={graduate_cap} alt="icon" className="w-[144px] h-[144px]" />
          <span
            className="text-white text-3xl font-bold "
            style={{ lineHeight: "43.8px" }}
          >
            School App
          </span>
        </div>

        <div className="text-white absolute bottom-4 z-10 flex flex-col px-auto w-full justify-center items-center ">
          <span className="text-[10px] " style={{ lineHeight: "12px" }}>
            Powered By
          </span>
          <span className="text-[14px] " style={{ lineHeight: "16px" }}>
            Infranix Technologies
          </span>
        </div>
      </div>

      <div className="col-span-1 flex flex-col justify-center pb-8 items-center bg-white dark:bg-gray-800">
        <div className="xl:min-w-[450px] px-8 ">
          <div className="mb-8"></div>
          <LoginText />
        </div>
      </div>
    </div>
  );
};

export default SideLoginPage;
