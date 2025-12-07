import React from "react";
const TailwindInteractivity = () => {
  return (
    <div className="p-6">
      <div title="Hover State">
        <button className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors">
          Hover Me
        </button>
      </div>
      <div className="mt-8"></div>
      <div title="Group Hover">
        <div className="group p-4 border border-gray-200 rounded gover:bg-gray-50 cursor-pointer transition-colors">
          <p className="text-gray-500 group-hover:text-blue-600 font-medium transition-colors">
            Hover the card to change me!
          </p>
        </div>
      </div>
    </div>
  );
};

export default TailwindInteractivity
