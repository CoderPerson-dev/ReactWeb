import React from "react";
import { Card, Row, Col } from "antd";
import {
  ThunderboltOutlined,
  SafetyOutlined,
  StarOutlined,
} from "@ant-design/icons";

const CardAntd = () => {
  return (
    <div className="text-center ml-14 mr-14 pb-32">
      <p className="text-3xl font-medium mb-6 mt-6">Why Choose Blism?</p>
      <Row gutter={16}>
        <Col span={8}>
          <div className="">
            <Card className=" hover:shadow-xl transition-shadow duration-300 border-gray-200 pb-10">
              <ThunderboltOutlined
                className="m-4"
                style={{ fontSize: "50px" }}
              />
              <p className="text-lg text-bold">Lightning Fast</p>
              <p className="text-gray-500">
                Experience blazing fast performance that keeps you ahead of the
                competition.
              </p>
            </Card>
          </div>
        </Col>
        <Col span={8}>
          <Card className=" hover:shadow-xl transition-shadow duration-300 border-gray-200 pb-10">
            <SafetyOutlined className="m-4" style={{ fontSize: "50px" }} />
            <p className="text-lg text-bold">Secure & Safe</p>
            <p className="text-gray-500">
              Your data is protected with enterprise-grade security and
              protection.
            </p>
          </Card>
        </Col>
        <Col span={8}>
          <Card className=" hover:shadow-xl transition-shadow duration-300 border-gray-200 pb-10">
            <StarOutlined className="m-4" style={{ fontSize: "50px" }} />
            <p className="text-lg text-bold">Premium Quality</p>
            <p className="text-gray-500">
              Built with attention to detail and commitment to experience.
            </p>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default CardAntd;
