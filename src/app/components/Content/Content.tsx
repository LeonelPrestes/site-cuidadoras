import ServicesSection from "./ServiceSection/ServiceSection";

export default function Content () {
    return(
        <div className="relative">
        {/* Seção Serviços */}
      <ServicesSection />
        {/* Seção Sobre */}
        <section
          id="about"
          className="h-screen flex items-center justify-center bg-blue-100"
        >
          <h1 className="text-3xl font-bold text-blue-900">Sobre Nós</h1>
        </section>
        {/* Seção Contato */}
        <section
          id="contact"
          className="h-screen flex items-center justify-center bg-yellow-100"
        >
          <h1 className="text-3xl font-bold text-yellow-900">Contato</h1>
        </section>
      </div>
    )
}