import React from "react";
import ServiceCard from "./ServiceCards/ServiceCard";

const services = [
  {
    title: "Acompanhamento de Paciente",
    description:
      "Oferecemos suporte e acompanhamento para pacientes em hospitais, clínicas e em casa.",
  },
  {
    title: "Atendimento Clínico Domiciliar",
    description:
      "Curativos, aplicação de injeção, aferição de sinais vitais e outros cuidados clínicos em domicílio.",
  },
  {
    title: "Fisioterapia",
    description:
      "Sessões de fisioterapia personalizadas para reabilitação e melhora da mobilidade.",
  },
];

export default function ServicesSection() {
  return (
    <section 
    id="services" 
    className="px-4 md:px-8 lg:px-16 pb-10"
    >
      <h1 className="text-2xl md:text-3xl font-bold text-blue-900 text-center mb-8 pt-4">
        Nossos Serviços
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
}
