import React from "react";
import { RocketOutlined } from '@ant-design/icons';

const AntdHeader = () => {
  return (
      <header className="bg-black text-white py-6 px-8 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <RocketOutlined style={{fontSize: '40px'}}/>
            <span className="text-2xl font-bold">Blism</span>
          </div>
          <nav className="space-x-6">
            <a href="#features" className="hover:text-gray-300 transition">
              Features
            </a>
            <a href="#pricing" className="hover:text-gray-300 transition">
              Pricing
            </a>
            <a href="#contact" className="hover:text-gray-300 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>
  );
};

export default AntdHeader;
