import React from "react";
import { Button } from "antd";

const HeroAntd = () => {
  return (
    <div className="pb-28 justify-items-center content-center">
      <p className="text-3xl text-center font-bold pt-32 pb-3">
        Welcome To Blism
      </p>
      <p className="text-base text-center text-gray-500">
        The next generation platform that transforms the way you work,
        collaborate, and succeed. Experience innovation at its finest.
      </p>
      <div >
        <Button
          type="primary"
          className="bg-black hover:bg-black border-black text-white mr-2"
          style={{ marginTop: "10px" }}
        >
          Get Started
        </Button>
        <Button className="border-black" style={{ marginTop: "20px" }}>
          Learn More
        </Button>
      </div>
    </div>
  );
};

export default HeroAntd;
