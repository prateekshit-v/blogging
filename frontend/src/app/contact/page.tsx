import React from "react";
import Image from "next/image";

export default function contactUs() {
  
  return (
    <div>
      <div className="first_container flex justify-center h-[50vh] items-center gap-[50px]">
        <div className="h-fit flex flex-col">
          <h1 className="font-bold text-3xl">Get in touch.</h1>
          <p>
            Want to get in touch? We'd love to hear from you. Here's how you can
            reach us.
          </p>
        </div>
        <div className="h-fit">
          <Image src="https://www.hubspot.com/hs-fs/hubfs/Contact%20Us/DO%20NOT%20USE-%202025%20Contact%20Us%20images%20%5Bcontact%20Teenie%20Rose%20for%20usage%5D/contact-us-illustration-crop.webp?width=901&height=644&name=contact-us-illustration-crop.webp"
            alt=""
            width={2} height={2}
            className="h-[300px] w-[500px]"
            unoptimized
          />
        </div>
      </div>
      <div className="second_container h-[50vh] flex justify-center gap-5">
        <div className="h-[300px] w-[25vw] flex flex-col gap-3 justify-center items-center">
          <Image
            src="https://www.hubspot.com/hubfs/Contact%20Us/calling.svg" width={2} height={2}
            alt=""
            className="h-[50px] w-[50px]"
          />
          <h2>Talk to Sales</h2>
          <p>
            Interested in HubSpot’s software? Just pick up the phone to chat
            with a member of our sales team.
          </p>
          <p>000800 050 3669</p>
        </div>
        <div className="h-[300px] w-[25vw]">
          <div className="h-[300px] w-[25vw] flex flex-col gap-3 justify-center items-center">
            <Image
              src="https://www.hubspot.com/hubfs/Contact%20Us/comments.svg" width={2} height={2}
              alt=""
              className="h-[50px] w-[50px]"
            />
            <h2>Contact Customer Support</h2>
            <p>
              Sometimes you need a little help from your friends. Or a HubSpot
              support rep. Don’t worry… we’re here for you.
            </p>
            <button className="bg-orange-600 h-[50px] text-white p-3 rounded-full">
              Contact Customer Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
