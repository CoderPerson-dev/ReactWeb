import React from "react";

const TailwindTypography = () => {
    return (
        <div className="p-6 border-b border-gray-200">
            <div className="space-y-2">
                <p className="text-sm">text-sm (Small text)</p>
                <p className="text-base">text-base (Default text)</p>
                <p className="text-lg">text-lg (Large text)</p>
                <p className="text-4xl">text-xl (Extra Large text)</p>
            </div>

            <div className="space-y-2">
                <p className="font-bold text-blue-600">Bold Blue Text</p>
                <p className="font-light text-gray-500">Light Gray Text</p>
            </div>

            <div className="mt-8"></div>

            <div className="bg-blue-500 text-white p-4 rounded inline-block">
                Blue Background
            </div>
        </div>
    );
};

export default TailwindTypography