"use client";

import React from "react";
import Head from "next/head";
import { ContactForm } from "@/components/sections/contact-form";
import { Row, Col, Card, List, Typography, Space, Avatar } from "antd";
import { DynamicIcon, IconName } from "@/components/common/icons";

export default function ContactPage() {
  const contactItems = [
    {
      key: "email",
      title: "Email",
      description: "zhanglee666@gmail.com",
      href: "mailto:zhanglee666@gmail.com",
      icon: "email" as IconName,
    },
    {
      key: "linkedin",
      title: "LinkedIn",
      description: "linkedin.com/in/leizhang",
      href: "https://linkedin.com/in/leizhang",
      icon: "linkedin" as IconName,
    },
    {
      key: "github",
      title: "GitHub",
      description: "github.com/leizhang",
      href: "https://github.com/leizhang",
      icon: "github" as IconName,
    },
    {
      key: "location",
      title: "Location",
      description: "Kirkland, WA",
      href: null as string | null,
      icon: "location" as IconName,
    },
  ];

  const { Title, Paragraph, Link: TextLink } = Typography as any;

  return (
    <>
      <Head>
        <title>Contact - Lei Zhang</title>
        <meta
          name="description"
          content="Get in touch with Lei Zhang for collaboration, job opportunities, or just to say hello."
        />
      </Head>
      <div className="min-h-screen py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Title
              level={1}
              className="!mb-2 text-text-primary dark:!text-white"
            >
              Get In Touch
            </Title>
            <Paragraph className="text-lg !mt-0 text-text-secondary dark:!text-gray-300 max-w-2xl mx-auto">
              I&apos;m always interested in new opportunities and exciting
              projects. Let&apos;s discuss how we can work together!
            </Paragraph>
          </div>

          <Row gutter={[32, 32]}>
            <Col xs={24} lg={12}>
              <Space direction="vertical" size={24} className="w-full">
                <Card
                  title={
                    <span className="text-text-primary dark:text-white">
                      Let&apos;s Connect
                    </span>
                  }
                  className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm"
                >
                  <List
                    itemLayout="horizontal"
                    dataSource={contactItems}
                    renderItem={(item) => (
                      <List.Item>
                        <List.Item.Meta
                          avatar={
                            <Avatar
                              size={48}
                              className="bg-white dark:bg-gray-700 shadow-lg flex items-center justify-center"
                            >
                              <DynamicIcon
                                name={item.icon}
                                size={24}
                                colored={true}
                                className="transition-transform duration-200 hover:scale-110"
                              />
                            </Avatar>
                          }
                          title={
                            <span className="font-semibold text-text-primary dark:text-white">
                              {item.title}
                            </span>
                          }
                          description={
                            item.href ? (
                              <a
                                href={item.href}
                                target={
                                  item.key !== "email" ? "_blank" : undefined
                                }
                                rel={
                                  item.key !== "email"
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                                className="text-primary-blue hover:text-blue-700"
                              >
                                {item.description}
                              </a>
                            ) : (
                              <span className="text-text-secondary dark:text-gray-300">
                                {item.description}
                              </span>
                            )
                          }
                        />
                      </List.Item>
                    )}
                  />
                </Card>

                <Card
                  title={
                    <span className="text-text-primary dark:text-white">
                      Quick Response
                    </span>
                  }
                  className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800"
                  bordered
                >
                  <Paragraph className="!mb-0 text-text-secondary dark:!text-gray-300">
                    I typically respond to emails within 24 hours. For urgent
                    matters, feel free to reach out via LinkedIn for a quicker
                    response.
                  </Paragraph>
                </Card>
              </Space>
            </Col>

            <Col xs={24} lg={12}>
              <Card
                title={
                  <span className="text-text-primary dark:text-white">
                    Send me a message
                  </span>
                }
                className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm"
                bordered
              >
                <ContactForm />
              </Card>
            </Col>
          </Row>

          <div className="mt-12">
            <Card
              title={
                <span className="text-text-primary dark:text-white">
                  My Location
                </span>
              }
              className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm"
              bordered
            >
              <div style={{ width: "100%" }}>
                <iframe
                  width="100%"
                  height="600"
                  frameBorder={0}
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src="https://maps.google.com/maps?width=100%25&height=600&hl=en&q=98033+(My%20Business%20Name)&t=&z=13&ie=UTF8&iwloc=B&output=embed"
                ></iframe>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
}
