import React from "react";
import { ServiceCard } from "@/components/index";

const services = [

  {
    title: "Go-to-Market Strategy",
    description: "Launch products efficiently",
    price: "$1,500",
    features: [
      { name: "Product Validation" },
      { name: "Target Segmentation" },
      { name: "Channel Planning" },
      { name: "Rapid Testing" },
      { name: "Content Framework" },
    ],
  },
  {
    title: "Paid Search & SEO",
    description: "Boost acquisition efficiently",
    price: "$2,000",
    features: [
      { name: "SEM Campaigns" },
      { name: "SEO Optimization" },
      { name: "Keyword Research" },
      { name: "Landing Pages" },
      { name: "Performance Reporting" },
    ],
    },
    {
    title: "Fractional CMO",
    description: "Interim leadership for teams",
    price: "$3,000",
    features: [
      { name: "Marketing Leadership" },
      { name: "Team Mentorship" },
      { name: "Market Analysis" },
      { name: "Campaign Optimization" },
      { name: "Performance Tracking" },
      { name: "Budget Guidance" },
    ],
  },
  {
    title: "Growth Audits",
    description: "Analyze and optimize campaigns",
    price: "Custom",
    features: [
      { name: "Channel Audit" },
      { name: "Funnel Analysis" },
      { name: "ROI Recommendations" },
      { name: "Roadmap Creation" },
      { name: "Workflow Optimization" },
    ],
  },
];

const ServicesSection = () => {
  return (
    <section className="services">
      <div className="container">
        <h2 className="services-title text-3xl font-bold mb-3 text-center">Plans and Pricing</h2>
        <p className="services-description text-center text-sm text-gray-700 mb-8">
          Receive unlimited credits when you pay yearly, and save on your plan.
        </p>

        <div className="services-list grid sm:grid-cols-2 xl:grid-cols-4 gap-[30px]">
          <ServiceCard service={services[0]} className="flex-1" />
          <ServiceCard service={services[1]} className="flex-1" />
          <ServiceCard service={services[2]} className="flex-1" />
          <ServiceCard service={services[3]} className="flex-1 bg-black text-white [&_li]:text-white! [&_button]:bg-white [&_button]:text-black! [&_button]:hover:bg-white" />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
