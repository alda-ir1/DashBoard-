'use client';

import Image from "next/image";
import { useState } from "react";
import { Home, Book, Target, Cpu, Gamepad2, Users, Trophy, Coffee } from "lucide-react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("home");

  const menuItems = [
    { icon: Home, id: "home" },
    { icon: Book, id: "missions" },
    { icon: Target, id: "simulations" },
    { icon: Cpu, id: "entertainment" },
    { icon: Gamepad2, id: "squad" },
    { icon: Users, id: "team" },
    { icon: Trophy, id: "stats" },
    { icon: Coffee, id: "profile" },
  ];

  const subjects = [
    { name: "ÁLGEBRA", color: "blue", action: "Adquirir Libro" },
    { name: "ARITMÉTICA", color: "orange", action: "Adquirir Libro" },
    { name: "GEOMETRÍA", color: "red", action: "Adquirir Libro" },
    { name: "QUÍMICA", color: "green", action: "Adquirir Libro" },
  ];

  const sections = [
    { name: "Biblioteca", color: "green", desc: "Contenido Orbital" },
    { name: "Misiones", color: "orange", desc: "Exámenes Académicos" },
    { name: "Simulaciones", color: "cyan", desc: "Labs Interactivos" },
    { name: "Entretenimiento", color: "purple", desc: "Juegos Educativos" },
    { name: "Escuadrón", color: "red", desc: "Torneos BR" },
  ];

  const colorClasses: Record<string, any> = {
    green: {
      border: "border-green-500",
      text: "text-green-400",
      hover: "hover:bg-green-500/10",
      button: "bg-green-600 hover:bg-green-700",
    },
    orange: {
      border: "border-orange-500",
      text: "text-orange-400",
      hover: "hover:bg-orange-500/10",
      button: "bg-orange-600 hover:bg-orange-700",
    },
    cyan: {
      border: "border-cyan-500",
      text: "text-cyan-400",
      hover: "hover:bg-cyan-500/10",
      button: "bg-cyan-600 hover:bg-cyan-700",
    },
    purple: {
      border: "border-purple-500",
      text: "text-purple-400",
      hover: "hover:bg-purple-500/10",
      button: "bg-purple-600 hover:bg-purple-700",
    },
    red: {
      border: "border-red-500",
      text: "text-red-400",
      hover: "hover:bg-red-500/10",
      button: "bg-red-600 hover:bg-red-700",
    },
    blue: {
      border: "border-blue-500",
      text: "text-blue-400",
      hover: "hover:bg-blue-500/10",
      button: "bg-blue-600 hover:bg-blue-700",
    },
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white relative overflow-hidden">
      {/* Sidebar */}
      <aside className="w-20 bg-gradient-to-b from-gray-900 to-gray-800 flex flex-col items-center py-4 space-y-6 border-r border-gray-700 z-20">
        <div className="text-lg font-bold tracking-widest">DC</div>
        {menuItems.map(({ icon: Icon, id }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`p-2 rounded-xl transition-all duration-300 ${
              activeTab === id ? "bg-orange-500 text-black" : "hover:bg-gray-700"
            }`}
          >
            <Icon className="w-6 h-6" />
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 relative overflow-y-auto">
        {/* 🔹 Header */}
        <div className="relative mb-8 pb-4 border-b border-gray-700">
          <div className="absolute top-[-10px] left-0 right-0 opacity-90 pointer-events-none">
          </div>
          <div className="flex justify-between items-center relative z-10">
            <div>
              <h1 className="text-2xl font-bold text-cyan-400">DAVID MOLCHE</h1>
              <p className="text-gray-400 text-sm">Academia DC-Orbital • ID-00000000</p>
            </div>
            <span className="bg-green-600 px-3 py-1 rounded-full text-sm font-semibold">
              Nivel 1
            </span>
          </div>
        </div>

        {/* 🔹 Secciones */}
        <div className="grid grid-cols-5 gap-4 mb-10">
          {sections.map((sec) => {
            const color = colorClasses[sec.color];
            return (
              <div key={sec.name} className="relative">
                <Image
                  src="/imagenes/card.svg"
                  alt="Card frame"
                  width={250}
                  height={120}
                  className="absolute inset-0 w-full h-full object-cover opacity-100 pointer-events-none"
                />
                <div
                  className={`relative z-10 border ${color.border} rounded-xl p-3 text-center bg-black/60 backdrop-blur-sm ${color.hover} transition-all`}
                >
                  <h2 className={`${color.text} font-semibold`}>{sec.name}</h2>
                  <p className="text-gray-400 text-xs">{sec.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 🔹 Materias */}
        <div className="grid grid-cols-4 gap-6">
          {subjects.map((subj) => {
            const color = colorClasses[subj.color];
            return (
              <div key={subj.name} className="relative">
                <Image
                  src="/imagenes/card_curso.svg"
                  alt="Course frame"
                  width={300}
                  height={200}
                  className="absolute inset-0 w-full h-full object-cover opacity-100 pointer-events-none"
                />
                <div className="relative z-10 rounded-xl border border-gray-700 bg-[#131a25]/90 p-6 text-center backdrop-blur-sm">
                  <h3 className="text-lg font-bold mb-4">{subj.name}</h3>
                  <button
                    className={`text-white font-semibold px-6 py-2 rounded-md transition-colors ${color.button}`}
                  >
                    {subj.action}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
