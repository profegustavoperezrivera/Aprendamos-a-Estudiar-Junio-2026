import React from 'react';
import { AnswersData } from '../types';
import { BookOpen, AlertTriangle, RefreshCw, Sparkles, CloudSun, Cloud, Sun } from 'lucide-react';

interface DiarioStepProps {
  answers: AnswersData;
  onChange: (updates: Partial<AnswersData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function DiarioStep({
  answers,
  onChange,
  onNext,
  onPrev
}: DiarioStepProps) {

  const isFormValid = 
    answers.diario_dificultadInicio.trim() &&
    answers.diario_dificultadRazon.trim() &&
    answers.diario_cambioProceso.trim() &&
    answers.diario_fraseResumen.trim() &&
    answers.diario_climaMental !== '';

  return (
    <div id="diario-step" className="max-w-3xl mx-auto space-y-8 py-4">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-cyan-600" />
          <span>Diario Reflexivo del Estudiante</span>
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Duración estimada: 15 minutos. El Diario reflexivo no es una tarea calificada por notas de examen, es una evidencia personal de tu crecimiento y aprendizaje. ¡Expresa tus sentimientos y reflexiones con total libertad!
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
        {/* Actividad 1 */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-gray-950 flex items-center gap-2">
            <span className="h-6 w-6 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center text-xs">1</span>
            <span>Actividad 1: Analizando las Dificultades</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col space-y-2">
              <label htmlFor="diario-dif-inicio" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                a. ¿Qué parte o ejercicio se te hizo más difícil al principio del cuadernillo?
              </label>
              <textarea
                id="diario-dif-inicio"
                rows={3}
                placeholder="Ej. Plantear la ecuación cuadrática en matemática o comprender los datos de temperatura del período de divergencia..."
                value={answers.diario_dificultadInicio}
                onChange={(e) => onChange({ diario_dificultadInicio: e.target.value })}
                className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-cyan-500 focus:ring focus:ring-cyan-100 transition-all"
              />
            </div>

            <div className="flex flex-col space-y-2">
              <label htmlFor="diario-dif-razon" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                b. ¿Por qué se te hizo difícil? ¿Fue un dato ignorado, una fórmula olvidada o una pregunta sin entender?
              </label>
              <select
                id="diario-dif-razon-select"
                value={answers.diario_dificultadRazon}
                onChange={(e) => onChange({ diario_dificultadRazon: e.target.value })}
                className="bg-white border border-gray-300 rounded-xl px-4 py-1.5 text-xs text-gray-900 focus:border-cyan-500 focus:ring focus:ring-cyan-100"
              >
                <option value="">-- Elige la razón principal --</option>
                <option value="Fue un dato que ignoré temporalmente">Dato que ignoré temporalmente</option>
                <option value="Una fórmula o contenido que no recordaba">Fórmula o contenido que no recordaba</option>
                <option value="Una pregunta o consigna que no entendí bien">Pregunta o consigna que no entendí bien</option>
                <option value="Falta de conocimientos previos en el área">Falta de conocimientos previos</option>
                <option value="Dificultad para estructurar el argumento lógico">Dificultad para estructurar el argumento lógico</option>
                <option value="Otro motivo personal">Otro motivo personal</option>
              </select>
              <textarea
                id="diario-dif-razon-custom"
                rows={2}
                placeholder="Explica detalladamente por qué se te complicó..."
                value={answers.diario_dificultadRazon}
                onChange={(e) => onChange({ diario_dificultadRazon: e.target.value })}
                className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-cyan-500 focus:ring focus:ring-cyan-100 transition-all mt-1"
              />
            </div>
          </div>
        </div>

        {/* Actividad 2 */}
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <h3 className="text-base font-bold text-gray-950 flex items-center gap-2">
            <span className="h-6 w-6 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center text-xs">2</span>
            <span>Actividad 2: Plan de Mejora Cognitiva</span>
          </h3>
          
          <div className="flex flex-col space-y-2">
            <label htmlFor="diario-cambio" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Si volvieras a hacer el cuadernillo, ¿qué herramienta o técnica usarías primero? ¿Qué cambiarías de tu proceso o qué harías diferente?
            </label>
            <textarea
              id="diario-cambio"
              rows={3}
              placeholder="Ej. Primero leería las preguntas del final antes que el texto, o subrayaría las variables y buscaría la palabra clave, o haría un mapa mental..."
              value={answers.diario_cambioProceso}
              onChange={(e) => onChange({ diario_cambioProceso: e.target.value })}
              className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-cyan-500 focus:ring focus:ring-cyan-100 transition-all"
            />
          </div>
        </div>

        {/* Actividad 3 */}
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <h3 className="text-base font-bold text-gray-950 flex items-center gap-2">
            <span className="h-6 w-6 rounded-lg bg-cyan-50 text-cyan-700 flex items-center justify-center text-xs">3</span>
            <span>Actividad 3: Resumen de Sentimiento</span>
          </h3>
          
          <div className="flex flex-col space-y-2">
            <label htmlFor="diario-frase" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Escribe una frase corta que resuma tu experiencia de hoy (si te sentiste confundido, aliviado, frustrado, divertido, u orgulloso de contestar bien):
            </label>
            <textarea
              id="diario-frase"
              rows={2}
              placeholder="Ej. Me sentí un poco frustrado al principio con la ecuación de Uber, pero al final me sentí muy orgulloso de entender la solución y explicársela a mi compañero..."
              value={answers.diario_fraseResumen}
              onChange={(e) => onChange({ diario_fraseResumen: e.target.value })}
              className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-cyan-500 focus:ring focus:ring-cyan-100 transition-all"
            />
          </div>
        </div>

        {/* Clima Mental Selector */}
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2 text-cyan-950 font-bold">
            <CloudSun className="h-5 w-5 text-cyan-600" />
            <h3>Cierre de Sesión: Tu Clima Mental</h3>
          </div>
          <p className="text-xs text-gray-500">
            Cierra tu sesión evaluando tu estado mental final tras completar el trabajo y la socialización en el aula:
          </p>

          <div className="flex gap-4">
            <button
              id="btn-clima-nublado"
              onClick={() => onChange({ diario_climaMental: 'nublado' })}
              className={`flex-1 p-4 border rounded-2xl flex flex-col items-center justify-center gap-2 transition-all ${
                answers.diario_climaMental === 'nublado'
                  ? 'bg-blue-50 border-blue-500 text-blue-900 shadow-sm scale-102 font-bold'
                  : 'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Cloud className="h-8 w-8 text-blue-400" />
              <div className="text-sm font-semibold">Nublado</div>
              <div className="text-xxs text-gray-400 max-w-[180px] text-center font-normal leading-tight">Si aún tienes algunas dudas o inquietudes sobre los ejercicios.</div>
            </button>

            <button
              id="btn-clima-despejado"
              onClick={() => onChange({ diario_climaMental: 'despejado' })}
              className={`flex-1 p-4 border rounded-2xl flex flex-col items-center justify-center gap-2 transition-all ${
                answers.diario_climaMental === 'despejado'
                  ? 'bg-amber-50 border-amber-500 text-amber-900 shadow-sm scale-102 font-bold'
                  : 'border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Sun className="h-8 w-8 text-amber-500" />
              <div className="text-sm font-semibold">Despejado</div>
              <div className="text-xxs text-gray-400 max-w-[180px] text-center font-normal leading-tight">Si lograste claridad, consenso y te sientes seguro de las respuestas.</div>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
        <button
          id="btn-diario-prev"
          onClick={onPrev}
          className="px-5 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-xl transition-all"
        >
          Atrás
        </button>

        <button
          id="btn-diario-next"
          disabled={!isFormValid}
          onClick={onNext}
          className={`px-6 py-2.5 rounded-xl font-medium text-sm transition-all shadow-sm ${
            isFormValid
              ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          Siguiente: Finalizar y Guardar
        </button>
      </div>
    </div>
  );
}
