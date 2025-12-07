import React from "react";

const ProfileCard = () => {
  return (
    <div className="mx-auto max-w-sm rounded-lg p-6 shadow-xl bg-black">
      {" "}
      <h2 className="mb-2 text-5xl font-bold text-white">
        {" "}
        Hello Tailwind{" "}
      </h2>{" "}
      <p className="text-amber-400">
        {" "}
        Styling with utility classes is fast!{" "}
      </p>{" "}
    </div>
  );
};

export default ProfileCard;
