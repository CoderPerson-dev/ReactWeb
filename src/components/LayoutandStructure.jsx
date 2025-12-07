import React from "react";

const TailwindLayout = () => {
    return (
        <div className="p-6 border-b border-gray-200">
            <div className="flex gap-4">
                <div className="p-4 bg-blue-200 rounded"> 01 </div>
                <div className="p-4 bg-blue-200 rounded"> 02 </div>
                <div className="p-4 bg-blue-200 rounded"> 03 </div>
            </div>
            <div className="mt-8"></div>
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-teal-200 h-12 rounded flex items-center justify-center">
                    1
                </div>
                <div className="bg-teal-200 h-12 rouded flex items-center justify-center">
                    2
                </div>
                <div className="bg-teal-200 h-12 rounded flex items-center justify-center">
                    3
                </div>
            </div>
        </div>
    );
};

export default TailwindLayout;