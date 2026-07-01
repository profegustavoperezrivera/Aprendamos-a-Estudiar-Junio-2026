import React, { useState } from 'react';
import { AnswersData } from '../types';
import { HelpCircle, Eye, RefreshCw, MessageSquare, AlertCircle } from 'lucide-react';

interface InicioStepProps {
  answers: AnswersData;
  onChange: (updates: Partial<AnswersData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function InicioStep({
  answers,
  onChange,
  onNext,
  onPrev
}: InicioStepProps) {
  const [revealed, setRevealed] = useState(!!answers.inicio_juicioFinal);

  const handleReveal = () => {
    if (answers.inicio_juicioInicial.trim()) {
      setRevealed(true);
    }
  };

  const isFormValid = 
    answers.inicio_juicioInicial.trim() && 
    (!revealed || (
      answers.inicio_juicioFinal.trim() &&
      answers.inicio_muestraParcial.trim() &&
      answers.inicio_ejemplosCotidianos.trim() &&
      answers.inicio_juzgarSinEvidencia.trim()
    ));

  return (
    <div id="inicio-step" className="max-w-3xl mx-auto space-y-8 py-4">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <HelpCircle className="h-6 w-6 text-indigo-600" />
          <span>Actividad de Inicio: La Foto Incompleta</span>
        </h2>
        <p className="text-gray-500 text-sm mt-1">
          Duración estimada: 25 minutos. Comprenderemos cómo la falta de datos y el sesgo de perspectiva pueden alterar nuestra percepción de la realidad y nuestra toma de decisiones.
        </p>
      </div>

      {/* STEP 1: Incomplete view */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="relative rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50 aspect-video md:aspect-auto md:h-64 flex items-center justify-center">
            <img
              src="/src/assets/images/foto_incompleta_1782939322112.jpg"
              alt="La foto incompleta"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-2 left-2 px-2.5 py-1 bg-black/60 text-white text-xs font-semibold rounded-lg">
              Vista Parcial
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">1. Primera Impresión</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Observa con atención el rostro angustiado del joven y la mano del anciano sobre su hombro. Al ver solo esta sección:
            </p>
            <div className="flex flex-col space-y-2">
              <label htmlFor="juicio-inicial" className="text-sm font-medium text-gray-700">
                En una palabra o frase, ¿qué crees que está sucediendo aquí? ¿Cuál es tu juicio sobre el joven?
              </label>
              <textarea
                id="juicio-inicial"
                rows={3}
                placeholder="Escribe tu primera impresión aquí..."
                value={answers.inicio_juicioInicial}
                onChange={(e) => onChange({ inicio_juicioInicial: e.target.value })}
                disabled={revealed}
                className="border border-gray-300 rounded-xl px-4 py-2 text-sm focus:border-indigo-500 focus:ring focus:ring-indigo-100 transition-all disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>

            {!revealed && (
              <button
                id="btn-reveal-photo"
                disabled={!answers.inicio_juicioInicial.trim()}
                onClick={handleReveal}
                className={`w-full py-2.5 px-4 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 shadow-sm ${
                  answers.inicio_juicioInicial.trim()
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Eye className="h-4 w-4" /> Revelar Imagen Completa
              </button>
            )}
          </div>
        </div>
      </div>

      {/* STEP 2: Complete view (Revealed) */}
      {revealed && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-8 animate-fade-in transition-all">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="relative rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-gray-50 aspect-video md:aspect-auto md:h-64 flex items-center justify-center">
              <img
                src="/src/assets/images/foto_completa_1782939336507.jpg"
                alt="La foto completa"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 left-2 px-2.5 py-1 bg-green-600 text-white text-xs font-semibold rounded-lg">
                Vista Completa
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-3 bg-green-50 text-green-800 text-xs rounded-xl border border-green-200 leading-relaxed flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                <span>
                  <strong>¡Contexto Completo!</strong> En realidad, se trata de una estación de bomberos histórica en El Salvador que ha sufrido un colapso estructural parcial por un terremoto. El joven está ayudando desinteresadamente a un anciano con bastón a evacuar con seguridad de la zona de derrumbe.
                </span>
              </div>
              
              <div className="flex flex-col space-y-2">
                <label htmlFor="juicio-final" className="text-sm font-medium text-gray-700">
                  2. ¿Cambió tu juicio ahora que ves la imagen completa? ¿Qué dato científico u observable te faltaba para no cometer un error de juicio?
                </label>
                <textarea
                  id="juicio-final"
                  rows={3}
                  placeholder="Explica qué cambió en tu percepción..."
                  value={answers.inicio_juicioFinal}
                  onChange={(e) => onChange({ inicio_juicioFinal: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-sm focus:border-indigo-500 focus:ring focus:ring-indigo-100 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Discussion Questions */}
          <div className="border-t border-gray-100 pt-6 space-y-6">
            <h4 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-indigo-600" />
              <span>Preguntas para Discutir (en Parejas o Tríos)</span>
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col space-y-2">
                <label htmlFor="muestra-parcial" className="text-sm font-medium text-gray-700">
                  ¿Qué pasa si un científico publica un resultado analizando solo una parte de la muestra?
                </label>
                <textarea
                  id="muestra-parcial"
                  rows={3}
                  placeholder="Ej. El resultado será sesgado..."
                  value={answers.inicio_muestraParcial}
                  onChange={(e) => onChange({ inicio_muestraParcial: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-indigo-500 focus:ring focus:ring-indigo-100 transition-all"
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="ejemplos-cotidianos" className="text-sm font-medium text-gray-700">
                  ¿Hay ejemplos en la vida diaria de presentación parcial de información para hacernos pensar de cierta forma?
                </label>
                <textarea
                  id="ejemplos-cotidianos"
                  rows={3}
                  placeholder="Ej. Redes sociales, noticias..."
                  value={answers.inicio_ejemplosCotidianos}
                  onChange={(e) => onChange({ inicio_ejemplosCotidianos: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-indigo-500 focus:ring focus:ring-indigo-100 transition-all"
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="juzgar-sin-evidencia" className="text-sm font-medium text-gray-700">
                  ¿Cómo se siente juzgar a alguien o ser juzgado sin evidencia y cómo afecta esto la convivencia escolar?
                </label>
                <textarea
                  id="juzgar-sin-evidencia"
                  rows={3}
                  placeholder="Ej. Se siente injusto, daña la confianza..."
                  value={answers.inicio_juzgarSinEvidencia}
                  onChange={(e) => onChange({ inicio_juzgarSinEvidencia: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-indigo-500 focus:ring focus:ring-indigo-100 transition-all"
                />
              </div>
            </div>

            {/* Reto de Aprendizaje */}
            <div className="bg-amber-50 text-amber-900 border border-amber-200 rounded-xl p-4 text-sm leading-relaxed">
              <strong>Reto de Análisis:</strong> Antes de aceptar una conclusión como verdadera (por ejemplo, al leer noticias en TikTok, Facebook o Instagram), acostúmbrate a preguntarte: <em>¿Qué parte de la foto o información no estoy viendo?</em>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
        <button
          id="btn-inicio-prev"
          onClick={onPrev}
          className="px-5 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-xl transition-all"
        >
          Atrás
        </button>

        <button
          id="btn-inicio-next"
          disabled={!isFormValid}
          onClick={onNext}
          className={`px-6 py-2.5 rounded-xl font-medium text-sm transition-all shadow-sm ${
            isFormValid
              ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
              : 'bg-gray-100 text-gray-400 cursor-not-allowed'
          }`}
        >
          Siguiente: Práctica Individual
        </button>
      </div>
    </div>
  );
}
