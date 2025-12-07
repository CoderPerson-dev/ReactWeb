import { Footer } from "antd/es/layout/layout";
import React from "react";
import { RocketOutlined } from '@ant-design/icons';

const AntdFooter = () => {
    return(
        <footer className="bg-black text-center p-4">
            <div>
                
                <p className="text-white text-bold text-xl mb-3"><RocketOutlined className="text-white p-2"/>Blism</p>
                <p className="text-gray-300 mb-3">Transforming the future, one innovation at a time.</p>
                <p className="text-gray-500 mb-3">© 2024 Blism. All Rights Reserved</p>
            </div>
        </footer>
    )
};

export default AntdFooter;