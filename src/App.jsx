import { useEffect } from "react";
import { motion } from "framer-motion";
import logo from "./assets/panelcore.jpg";
import { FaWhatsapp } from "react-icons/fa";

export default function App() {
  const env = import.meta.env;
  useEffect(() => {
    document.title = env.VITE_APP_TITLE || "Panel Core";

    // Cambiar <meta name="description">
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", env.VITE_APP_DESCRIPTION || "");

    // Cambiar <meta name="keywords">
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) metaKeywords.setAttribute("content", env.VITE_APP_KEYWORDS || "");

    // Cambiar <meta name="author">
    const metaAuthor = document.querySelector('meta[name="author"]');
    if (metaAuthor) metaAuthor.setAttribute("content", env.VITE_APP_AUTHOR || "");

    document.querySelector('link[rel="icon"]').setAttribute('href', env.VITE_APP_ICON || '/vite.svg');
  }, []);

  return (
    <div className="font-sans text-gray-800 bg-white">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full min-h-screen flex items-center justify-center bg-blue-50 transition-group">
        <img
          src={logo}
          alt="Paneles Agrícolas"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative max-w-3xl text-center p-6">
          <h1

            className="text-4xl md:text-6xl font-bold transition-component"
          >
            PanelCore — Innovación en Paneles para Agricultura
          </h1>
          <p className="mt-8 text-lg md:text-xl text-gray-700 transition-component">
            Soluciones resistentes, eficientes y diseñadas para el futuro del sector agrícola.
          </p>
          {/* <button className="mt-6 px-8 py-3 bg-orange-500 text-white rounded-xl font-semibold shadow hover:bg-orange-600 transition">
            Contáctanos
          </button> */}
          <a
            href={`https://wa.me/${env.VITE_WHATSAPP}?text=${encodeURIComponent(env.VITE_WHATSAPP_MESSAGE)}`}
            // "https://wa.me/NUMERO?TEXTO=Hola%2C%20quiero%20información%20sobre%20PanelCore"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 px-4 py-3 rounded-xl text-white font-semibold bg-orange-500 hover:bg-orange-300 transition"
          >
            <FaWhatsapp size={32} /> Contáctanos
          </a>
        </div>
      </motion.section>

      {/* Servicios */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto py-20 px-6 transition-group">
        <h2 className="text-3xl font-bold text-blue-900 text-center mb-12 transition-component">
          Nuestros Servicios
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow transition-component">
            <h3 className="text-xl font-semibold text-blue-800 mb-2">Instalación de Paneles</h3>
            <p className="text-gray-600">Montaje profesional de paneles para invernaderos y áreas agrícolas.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow transition-component">
            <h3 className="text-xl font-semibold text-blue-800 mb-2">Mantenimiento</h3>
            <p className="text-gray-600">Revisión, limpieza y reparación para maximizar la vida útil.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow transition-component">
            <h3 className="text-xl font-semibold text-blue-800 mb-2">Fabricación Especializada</h3>
            <p className="text-gray-600">Paneles personalizados según las necesidades de tu producción.</p>
          </div>
        </div>
      </motion.section>

      {/* About Us */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-blue-50 py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center transition-group">
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-4 transition-component">Sobre PanelCore</h2>
            <p className="text-gray-700 leading-relaxed transition-component">
              Somos una empresa dedicada a brindar soluciones modernas en paneles agrícolas.
              Combinamos tecnología, resistencia y diseño para crear estructuras óptimas para el crecimiento y cuidado de productos agrícolas.
            </p>
          </div>
          <div className="w-full h-64 bg-gray-200 rounded-xl transition-component">
            <img className="h-60" src={logo} alt="Panle Core" />
          </div>
        </div>
      </motion.section>

      {/* Freq. Question */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto py-16 px-6 text-center transition-group">
        <h2 className="text-3xl font-bold text-blue-900 transition-component">Preguntas Frecuentes</h2>

        <table className="w-full mt-8 text-left transition-component">
          <tbody>
            <tr className="border-b">
              <td className="py-4 font-medium">¿Qué tipos de paneles ofrecen?</td>
              <td className="py-4 text-gray-700">Ofrecemos paneles de policarbonato, vidrio templado y paneles solares adaptados a necesidades agrícolas.</td>
            </tr>
            <tr className="border-b">
              <td className="py-4 font-medium">¿Cuál es la durabilidad de sus paneles?</td>
              <td className="py-4 text-gray-700">Nuestros paneles están diseñados para resistir condiciones climáticas adversas y tienen una vida útil de hasta 15 años con el mantenimiento adecuado.</td>
            </tr>
            <tr className="border-b">
              <td className="py-4 font-medium">¿Ofrecen servicios de instalación?</td>
              <td className="py-4 text-gray-700">Sí, contamos con un equipo especializado para la instalación profesional de todos nuestros paneles.</td>
            </tr>
          </tbody>
        </table>
      </motion.section>

      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${env.VITE_WHATSAPP}?text=${encodeURIComponent(env.VITE_WHATSAPP_MESSAGE)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed right-4 bottom-4 bg-green-500 p-3 rounded-full shadow-xl text-white whatsapp-pulse z-50 hover:scale-[1.05] transition-transform duration-300"
      >
        <FaWhatsapp size={32} />
      </a>
    </div>
  );
}