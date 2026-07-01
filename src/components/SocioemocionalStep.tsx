import React from 'react';
import { AnswersData } from '../types';
import { Smile, HelpCircle, ArrowRightLeft, Info } from 'lucide-react';

interface SocioemocionalStepProps {
  answers: AnswersData;
  onChange: (updates: Partial<AnswersData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function SocioemocionalStep({
  answers,
  onChange,
  onNext,
  onPrev
}: SocioemocionalStepProps) {

  const getDilemaLabel = (val: number) => {
    if (val < 20) return 'Totalmente en desacuerdo';
    if (val < 45) return 'Moderadamente en desacuerdo';
    if (val <= 55) return 'Neutro / Indeciso';
    if (val < 80) return 'Moderadamente de acuerdo';
    return 'Totalmente de acuerdo';
  };

  const isFormValid = 
    answers.socio_dilema1_arg.trim() &&
    answers.socio_dilema2_arg.trim() &&
    answers.socio_dilema3_arg.trim();

  return (
    <div id="socioemocional-step" className="max-w-3xl mx-auto space-y-8 py-4">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Smile className="h-6 w-6 text-pink-600 animate-pulse" />
          <span>Franja Socioemocional: El Barómetro Humano</span>
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Duración estimada: 15 minutos. Reflexiona y toma una postura ética sobre los siguientes dilemas de la vida real y la tecnología.
        </p>
      </div>

      <div className="bg-amber-50 text-amber-900 border border-amber-200 rounded-xl p-4 text-xs leading-relaxed flex gap-2">
        <Info className="h-4 w-4 shrink-0 mt-0.5" />
        <div>
          <strong>Regla del Barómetro Humano:</strong> Ubica tu postura en el deslizador. Intenta argumentar usando datos o consecuencias probables, no solamente preferencias u opiniones superficiales.
        </div>
      </div>

      {/* Dilema 1 */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-gray-950 flex items-center gap-2">
          <span className="h-6 w-6 rounded-lg bg-pink-100 text-pink-700 flex items-center justify-center text-xs">A</span>
          <span>Dilema 1: IA para otorgamiento de Becas</span>
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          ¿Debería una Inteligencia Artificial (IA) decidir las becas escolares solo basándose en calificaciones y asistencia, eliminando por completo las entrevistas presenciales para evitar favoritismo?
        </p>
        
        <div className="space-y-2 pt-2">
          <div className="flex justify-between text-xs font-semibold text-gray-500">
            <span>Totalmente en desacuerdo</span>
            <span className="text-pink-600 font-bold bg-pink-50 px-2.5 py-0.5 rounded-full border border-pink-100">
              {getDilemaLabel(answers.socio_dilema1_val)} ({answers.socio_dilema1_val}%)
            </span>
            <span>Totalmente de acuerdo</span>
          </div>
          <input
            type="range"
            id="slider-dilema-1"
            min="0"
            max="100"
            value={answers.socio_dilema1_val}
            onChange={(e) => onChange({ socio_dilema1_val: parseInt(e.target.value) })}
            className="w-full accent-pink-600 cursor-pointer h-2 bg-gray-200 rounded-lg appearance-none"
          />
        </div>

        <div className="flex flex-col space-y-1.5 pt-2">
          <label htmlFor="arg-dilema-1" className="text-xs font-semibold text-gray-700">Explica tus argumentos:</label>
          <textarea
            id="arg-dilema-1"
            rows={3}
            placeholder="¿Por qué adoptas esta postura? ¿Cuáles serían los riesgos de deshumanizar las becas o los beneficios de evitar corrupción?..."
            value={answers.socio_dilema1_arg}
            onChange={(e) => onChange({ socio_dilema1_arg: e.target.value })}
            className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-pink-500 focus:ring focus:ring-pink-100 transition-all"
          />
        </div>
      </div>

      {/* Dilema 2 */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-gray-950 flex items-center gap-2">
          <span className="h-6 w-6 rounded-lg bg-pink-100 text-pink-700 flex items-center justify-center text-xs">B</span>
          <span>Dilema 2: Desarrollo Turístico vs Ecología</span>
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          En una comunidad costera salvadoreña, una empresa ofrece construir un gran hotel turístico que dará empleo directo a 200 familias, pero para hacerlo debe destruir una zona de manglares que protege a la costa de inundaciones y es refugio de vida silvestre. ¿Se debe permitir la construcción?
        </p>
        
        <div className="space-y-2 pt-2">
          <div className="flex justify-between text-xs font-semibold text-gray-500">
            <span>Totalmente en desacuerdo</span>
            <span className="text-pink-600 font-bold bg-pink-50 px-2.5 py-0.5 rounded-full border border-pink-100">
              {getDilemaLabel(answers.socio_dilema2_val)} ({answers.socio_dilema2_val}%)
            </span>
            <span>Totalmente de acuerdo</span>
          </div>
          <input
            type="range"
            id="slider-dilema-2"
            min="0"
            max="100"
            value={answers.socio_dilema2_val}
            onChange={(e) => onChange({ socio_dilema2_val: parseInt(e.target.value) })}
            className="w-full accent-pink-600 cursor-pointer h-2 bg-gray-200 rounded-lg appearance-none"
          />
        </div>

        <div className="flex flex-col space-y-1.5 pt-2">
          <label htmlFor="arg-dilema-2" className="text-xs font-semibold text-gray-700">Explica tus argumentos:</label>
          <textarea
            id="arg-dilema-2"
            rows={3}
            placeholder="¿Es prioritario el bienestar económico inmediato de las familias o la seguridad ecológica a largo plazo frente a tormentas?..."
            value={answers.socio_dilema2_arg}
            onChange={(e) => onChange({ socio_dilema2_arg: e.target.value })}
            className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-pink-500 focus:ring focus:ring-pink-100 transition-all"
          />
        </div>
      </div>

      {/* Dilema 3 */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-gray-950 flex items-center gap-2">
          <span className="h-6 w-6 rounded-lg bg-pink-100 text-pink-700 flex items-center justify-center text-xs">C</span>
          <span>Dilema 3: Privacidad de Datos y Algoritmos de Redes Sociales</span>
        </h3>
        <p className="text-sm text-gray-700 leading-relaxed">
          Una red social detecta que un estudiante de 9o grado publica constantemente mensajes tristes y de frustración. El algoritmo decide enviarle de forma automática publicidad de clínicas psicológicas privadas de pago, y al mismo tiempo notifica de forma silenciosa a la universidad donde el joven quiere aplicar que el postulante muestra inestabilidad emocional. ¿Es justo que se utilicen sus datos de esta forma?
        </p>
        
        <div className="space-y-2 pt-2">
          <div className="flex justify-between text-xs font-semibold text-gray-500">
            <span>Totalmente en desacuerdo</span>
            <span className="text-pink-600 font-bold bg-pink-50 px-2.5 py-0.5 rounded-full border border-pink-100">
              {getDilemaLabel(answers.socio_dilema3_val)} ({answers.socio_dilema3_val}%)
            </span>
            <span>Totalmente de acuerdo</span>
          </div>
          <input
            type="range"
            id="slider-dilema-3"
            min="0"
            max="100"
            value={answers.socio_dilema3_val}
            onChange={(e) => onChange({ socio_dilema3_val: parseInt(e.target.value) })}
            className="w-full accent-pink-600 cursor-pointer h-2 bg-gray-200 rounded-lg appearance-none"
          />
        </div>

        <div className="flex flex-col space-y-1.5 pt-2">
          <label htmlFor="arg-dilema-3" className="text-xs font-semibold text-gray-700">Explica tus argumentos:</label>
          <textarea
            id="arg-dilema-3"
            rows={3}
            placeholder="¿Consideras aceptable la ayuda automatizada o una grave invasión de la privacidad que perjudica su futuro académico?..."
            value={answers.socio_dilema3_arg}
            onChange={(e) => onChange({ socio_dilema3_arg: e.target.value })}
            className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-pink-500 focus:ring focus:ring-pink-100 transition-all"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
        <button
          id="btn-socio-prev"
          onClick={onPrev}
          className="px-5 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-xl transition-all"
        >
          Atrás
        </button>

        <button
          id="btn-socio-next"
          disabled={!isFormValid}
          onClick={onNext}
          className={`px-6 py-2.5 rounded-xl font-medium text-sm transition-all shadow-sm ${
            isFormValid
              ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          Siguiente: Trabajo Colaborativo y Socialización
        </button>
      </div>
    </div>
  );
}
