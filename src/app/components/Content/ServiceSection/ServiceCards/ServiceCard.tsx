import React from "react";

interface ServiceCardProps {
  title: string;
  description: string;
}

export default function ServiceCard({ title, description }: ServiceCardProps) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-200 transition-all hover:shadow-lg">
      <h2 className="text-xl font-semibold text-blue-900">{title}</h2>
      <p className="text-gray-600 mt-2">{description}</p>
    </div>
  );
}