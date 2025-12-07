import React from "react";
import { Button, Flex } from "antd";

const AntdButtons = () => {
    const handleClick = () => {
        alert("Button Clicked!");
    };
    return(
        <div style={{ padding: "20px" }}>
            <Flex gap="small" wrap style={{ marginBottom: "20px" }}>
                <Button type="primary" onClick={handleClick}>
                    Primary
                </Button>
                <Button onClick={handleClick}>Default</Button>
                <Button type="dashed" onClick={handleClick}>
                    Dashed
                </Button>
                <Button type="text">Text</Button>
                <Button type="link">Link</Button>
            </Flex>
        </div>
    );
};

export default AntdButtons