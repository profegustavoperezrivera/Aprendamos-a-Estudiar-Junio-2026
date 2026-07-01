import React from 'react';
import { AnswersData } from '../types';
import { Users, MessagesSquare, Lightbulb, ClipboardList } from 'lucide-react';

interface ColaborativoStepProps {
  answers: AnswersData;
  onChange: (updates: Partial<AnswersData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function ColaborativoStep({
  answers,
  onChange,
  onNext,
  onPrev
}: ColaborativoStepProps) {

  const isFormValid = 
    answers.colaborativo_notas.trim() &&
    answers.socializacion_notas.trim();

  return (
    <div id="colaborativo-step" className="max-w-3xl mx-auto space-y-8 py-4">
      <div className="border-b border-white/20 pb-4">
        <h2 className="text-2xl font-bold text-white drop-shadow-sm flex items-center gap-2">
          <Users className="h-6 w-6 text-white" />
          <span>Análisis Crítico y Socialización (Individual o en Grupo)</span>
        </h2>
        <p className="text-white/80 text-sm mt-1 font-medium">
          Duración estimada: 40 minutos de análisis individual o grupal + 35 minutos de socialización y reflexión de respuestas.
        </p>
      </div>

      {/* Trabajo Colaborativo Section */}
      <div className="bg-white/30 backdrop-blur-2xl border border-white/40 rounded-2xl p-6 shadow-lg space-y-4">
        <div className="flex items-center gap-3 text-purple-950 font-bold">
          <ClipboardList className="h-5 w-5 text-purple-850" />
          <h3>1. Análisis y Trabajo Individual o Colaborativo (40 minutos)</h3>
        </div>
        <p className="text-sm text-slate-800 leading-relaxed font-medium">
          Puedes trabajar de manera <strong>individual o reunirte en parejas/tríos</strong> según te indique el profesor Gustavo Pérez. Analiza tus procesos y soluciones del cuadernillo. Concéntrate en aquellos ejercicios que te representaron mayor dificultad. Recuerda que el objetivo es explicar de forma clara <strong>cómo se llegó a la respuesta</strong>, detallando tu lógica y razonamiento.
        </p>
        
        <div className="flex flex-col space-y-1.5 pt-2">
          <label htmlFor="colaborativo-notas" className="text-xs font-semibold text-slate-800">
            Anota aquí tus conclusiones, métodos alternativos o explicaciones detalladas de tus procesos:
          </label>
          <textarea
            id="colaborativo-notas"
            rows={4}
            placeholder="Ej. Al revisar mis ecuaciones del conductor de Uber, determiné que la Opción 2 es la más conveniente porque Ernesto gasta menos recursos al realizar menos viajes y mantiene el nivel de ingresos necesario..."
            value={answers.colaborativo_notas}
            onChange={(e) => onChange({ colaborativo_notas: e.target.value })}
            className="bg-white/45 border border-white/45 rounded-xl px-4 py-2 text-xs text-slate-900 placeholder-slate-500 focus:border-purple-500 focus:ring focus:ring-purple-100 transition-all"
          />
        </div>
      </div>

      {/* Socialización Section */}
      <div className="bg-white/30 backdrop-blur-2xl border border-white/40 rounded-2xl p-6 shadow-lg space-y-4">
        <div className="flex items-center gap-3 text-purple-950 font-bold">
          <MessagesSquare className="h-5 w-5 text-purple-850" />
          <h3>2. Argumentación y Preparación de Socialización (35 minutos)</h3>
        </div>
        <p className="text-sm text-slate-800 leading-relaxed font-medium">
          Prepara tus argumentos para debatir o compartir públicamente con la clase o tu docente. Explica cómo encontraste las respuestas y a qué dificultades te enfrentaste. ¿Cómo justificarías tu método ante opiniones contrarias? Anota tus argumentos basados en evidencias y razonamientos lógicos.
        </p>
        
        <div className="flex flex-col space-y-1.5 pt-2">
          <label htmlFor="socializacion-notas" className="text-xs font-semibold text-slate-800">
            Anota aquí tus mejores argumentos e ideas clave para compartir con el grupo general:
          </label>
          <textarea
            id="socializacion-notas"
            rows={4}
            placeholder="Ej. Para argumentar mi postura en ciencia sobre el calentamiento global, considero que a largo plazo la correlación con el CO2 es clara, pero es importante tomar en cuenta otras variables temporales en los lapsos donde hay fluctuaciones..."
            value={answers.socializacion_notas}
            onChange={(e) => onChange({ socializacion_notas: e.target.value })}
            className="bg-white/45 border border-white/45 rounded-xl px-4 py-2 text-xs text-slate-900 placeholder-slate-500 focus:border-purple-500 focus:ring focus:ring-purple-100 transition-all"
          />
        </div>
      </div>

      {/* Checklist items for motivation */}
      <div className="bg-purple-500/25 border border-purple-200/40 rounded-xl p-4 text-xs text-purple-950 flex gap-3 font-medium">
        <Lightbulb className="h-5 w-5 text-purple-900 shrink-0" />
        <div className="space-y-1">
          <strong>Consejo de Autoevaluación:</strong>
          <p>Explicar tus métodos a ti mismo o a tus compañeros te ayuda a consolidar lo aprendido. ¡Ese es el verdadero sentido del aprendizaje formativo!</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-white/20">
        <button
          id="btn-colab-prev"
          onClick={onPrev}
          className="px-5 py-2.5 bg-white/60 hover:bg-white/80 border border-white/40 text-slate-800 text-sm font-bold rounded-xl transition-all cursor-pointer shadow-sm"
        >
          Atrás
        </button>

        <button
          id="btn-colab-next"
          disabled={!isFormValid}
          onClick={onNext}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-md ${
            isFormValid
              ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer hover:shadow-indigo-500/30'
              : 'bg-white/20 text-white/50 border border-white/10 cursor-not-allowed'
          }`}
        >
          Siguiente: Diario Reflexivo
        </button>
      </div>
    </div>
  );
}
