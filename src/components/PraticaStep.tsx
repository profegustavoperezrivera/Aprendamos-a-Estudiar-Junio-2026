import React, { useState } from 'react';
import { AnswersData } from '../types';
import ActiveBreak from './ActiveBreak';
import { 
  BookOpen, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  HelpCircle, 
  BarChart2, 
  Calculator, 
  Heart, 
  Sun, 
  Cloud,
  Star,
  Activity,
  Award
} from 'lucide-react';

interface PraticaStepProps {
  answers: AnswersData;
  onChange: (updates: Partial<AnswersData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function PraticaStep({
  answers,
  onChange,
  onNext,
  onPrev
}: PraticaStepProps) {
  const [subTab, setSubTab] = useState<'mate' | 'lectura' | 'ciencia'>('mate');
  const [showActiveBreakModal, setShowActiveBreakModal] = useState(false);

  return (
    <div id="pratica-step" className="max-w-4xl mx-auto space-y-6 py-2 text-slate-900">
      {/* Active Pause floating trigger bar */}
      <div className="bg-amber-500/25 backdrop-blur-md border border-amber-200/40 rounded-2xl p-4 shadow-lg flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-white/40 p-2 rounded-xl text-amber-900 shadow-sm animate-pulse">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-bold text-white drop-shadow-sm text-sm">¿Llevas 50 minutos estudiando?</h4>
            <p className="text-xs text-white/90 font-medium">Te corresponde hacer una pausa activa guiada de estiramiento y respiración.</p>
          </div>
        </div>
        <button
          id="btn-trigger-active-break"
          onClick={() => setShowActiveBreakModal(!showActiveBreakModal)}
          className="px-4 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
        >
          {showActiveBreakModal ? 'Ocultar Pausa' : 'Abrir Pausa Activa'}
        </button>
      </div>

      {showActiveBreakModal && (
        <div className="animate-fade-in transition-all">
          <ActiveBreak />
        </div>
      )}

      {/* Main Area Header */}
      <div className="border-b border-white/20 pb-3 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white drop-shadow-sm flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-white" />
            <span>Práctica Individual del Cuadernillo</span>
          </h2>
          <p className="text-white/80 text-sm mt-1 font-medium">
            Resuelve de forma autónoma los ítems de las áreas de Matemática, Lectura y Ciencia.
          </p>
        </div>
      </div>

      {/* Subject Tabs */}
      <div className="flex border-b border-white/25 bg-white/20 backdrop-blur-md rounded-2xl p-1 gap-1.5 shadow-md">
        <button
          id="tab-sub-mate"
          onClick={() => setSubTab('mate')}
          className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
            subTab === 'mate'
              ? 'bg-white/50 text-indigo-950 font-bold shadow-md'
              : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}
        >
          <Calculator className="h-4 w-4" />
          <span>Matemática</span>
        </button>
        <button
          id="tab-sub-lectura"
          onClick={() => setSubTab('lectura')}
          className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
            subTab === 'lectura'
              ? 'bg-white/50 text-indigo-950 font-bold shadow-md'
              : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          <span>Lectura</span>
        </button>
        <button
          id="tab-sub-ciencia"
          onClick={() => setSubTab('ciencia')}
          className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
            subTab === 'ciencia'
              ? 'bg-white/50 text-indigo-950 font-bold shadow-md'
              : 'text-white/80 hover:text-white hover:bg-white/10'
          }`}
        >
          <BarChart2 className="h-4 w-4" />
          <span>Ciencia</span>
        </button>
      </div>

      {/* SUB-TAB: MATEMÁTICA */}
      {subTab === 'mate' && (
        <div id="sub-mate-content" className="space-y-8 animate-fade-in">
          {/* Ejemplo: Panes con Pollo */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
              <div>
                <span className="text-xs px-2.5 py-0.5 bg-blue-50 text-blue-700 font-medium rounded-full border border-blue-200 uppercase tracking-wider">
                  Trabajo Orientado por el Docente
                </span>
                <h3 className="text-xl font-bold text-gray-950 mt-2">Ítem de Ejemplo: Venta de Panes con Pollo</h3>
              </div>
              <Calculator className="h-8 w-8 text-blue-600 opacity-60" />
            </div>

            {/* Problem Statement */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-800 leading-relaxed space-y-3">
              <p>
                <strong>Situación:</strong> María vende panes con pollo en una feria escolar. Cada pan con pollo lo vende a <strong>$2.50</strong> y en promedio logra vender <strong>40 panes</strong>.
              </p>
              <p>
                María descubrió que, si lo vende en combo agregando una bebida y aumenta el precio a <strong>$3.00</strong>, hace <strong>5 ventas menos</strong> que el promedio de ventas, porque algunas personas prefieren comprar solo el pan.
              </p>
            </div>

            {/* Questions */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-2">
                  <label htmlFor="mate-e-p1" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Pregunta 1: ¿Cuánto dinero obtiene María en promedio vendiendo 40 panes con pollo a $2.50 cada uno?
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2 text-gray-400 font-semibold text-sm">$</span>
                    <input
                      type="text"
                      id="mate-e-p1"
                      placeholder="0.00"
                      value={answers.mate_ejemploP1}
                      onChange={(e) => onChange({ mate_ejemploP1: e.target.value })}
                      className="w-full border border-gray-300 rounded-xl pl-8 pr-4 py-1.5 text-sm font-semibold focus:border-blue-500 focus:ring focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-2">
                  <label htmlFor="mate-e-p2" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Pregunta 2: Si vende el combo a $3.00 y realiza 5 ventas menos, ¿cuánto dinero obtiene ahora?
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2 text-gray-400 font-semibold text-sm">$</span>
                    <input
                      type="text"
                      id="mate-e-p2"
                      placeholder="0.00"
                      value={answers.mate_ejemploP2}
                      onChange={(e) => onChange({ mate_ejemploP2: e.target.value })}
                      className="w-full border border-gray-300 rounded-xl pl-8 pr-4 py-1.5 text-sm font-semibold focus:border-blue-500 focus:ring focus:ring-blue-100"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="mate-e-p3" className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Pregunta 3: ¿Cuál de las dos opciones le genera más ingresos? Explica tu respuesta utilizando cálculos matemáticos.
                </label>
                <textarea
                  id="mate-e-p3"
                  rows={3}
                  placeholder="Escribe tu razonamiento y cálculos..."
                  value={answers.mate_ejemploP3}
                  onChange={(e) => onChange({ mate_ejemploP3: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-sm focus:border-blue-500 focus:ring focus:ring-blue-100"
                />
              </div>

              {/* Difficulty evaluation picker */}
              <div className="space-y-2 pt-2 border-t border-gray-100">
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider block">Autoevaluación: ¿Qué tan difícil te resultó este ejemplo?</span>
                <div className="flex gap-4">
                  <button
                    id="btn-diff-e-easy"
                    onClick={() => onChange({ mate_ejemploDificultad: 'fácil' })}
                    className={`flex-1 py-2 px-3 border rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-2 ${
                      answers.mate_ejemploDificultad === 'fácil'
                        ? 'bg-green-50 border-green-500 text-green-700 shadow-sm'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Heart className="h-4 w-4 text-green-500 fill-green-500" />
                    <span>Fácil (Corazón)</span>
                  </button>
                  <button
                    id="btn-diff-e-med"
                    onClick={() => onChange({ mate_ejemploDificultad: 'intermedio' })}
                    className={`flex-1 py-2 px-3 border rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-2 ${
                      answers.mate_ejemploDificultad === 'intermedio'
                        ? 'bg-amber-50 border-amber-500 text-amber-700 shadow-sm'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Sun className="h-4 w-4 text-amber-500 fill-amber-500" />
                    <span>Intermedio (Sol)</span>
                  </button>
                  <button
                    id="btn-diff-e-hard"
                    onClick={() => onChange({ mate_ejemploDificultad: 'difícil' })}
                    className={`flex-1 py-2 px-3 border rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-2 ${
                      answers.mate_ejemploDificultad === 'difícil'
                        ? 'bg-blue-50 border-blue-500 text-blue-700 shadow-sm'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Cloud className="h-4 w-4 text-blue-500 fill-blue-500" />
                    <span>Difícil (Nube)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Ejercicio Principal: Ernesto Conductor de Uber */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
              <div>
                <span className="text-xs px-2.5 py-0.5 bg-red-50 text-red-700 font-medium rounded-full border border-red-200 uppercase tracking-wider">
                  Trabajo Autónomo del Estudiante
                </span>
                <h3 className="text-xl font-bold text-gray-950 mt-2">El Conductor de Uber en San Salvador</h3>
              </div>
              <Calculator className="h-8 w-8 text-red-600 opacity-60" />
            </div>

            {/* Problem Statement */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-800 leading-relaxed space-y-3">
              <p>
                <strong>Situación:</strong> Ernesto es conductor de Uber en San Salvador. En promedio, realiza viajes cortos que le generan <strong>$4.00 netos</strong> por viaje y completa <strong>120 viajes por semana</strong>. Ernesto necesita un ingreso de exactamente <strong>$495.00 semanales</strong> para pagar la cuota de su vehículo y cubrir sus gastos.
              </p>
              <p>
                Él ha observado que, si ajusta la app para aceptar viajes ligeramente más largos, por cada aumento de <strong>$0.50</strong> en la tarifa promedio, realiza aproximadamente <strong>10 viajes menos</strong> a la semana porque los recorridos le toman más tiempo.
              </p>
            </div>

            {/* Phase 1: El desafío */}
            <div className="space-y-4 pt-2 border-t border-gray-100">
              <div className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                <span className="h-5 w-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs">1</span>
                <span>Fase 1: El Desafío</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-2">
                  <label htmlFor="mate-uber-p1" className="text-xs font-semibold text-gray-700">
                    Pregunta 1: ¿Qué te pide encontrar el problema?
                  </label>
                  <textarea
                    id="mate-uber-p1"
                    rows={2}
                    placeholder="Describe las metas de búsqueda del problema..."
                    value={answers.mate_uberP1}
                    onChange={(e) => onChange({ mate_uberP1: e.target.value })}
                    className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-blue-500 focus:ring focus:ring-blue-100"
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <label htmlFor="mate-uber-p2" className="text-xs font-semibold text-gray-700">
                    Pregunta 2: ¿Qué datos te brinda el problema?
                  </label>
                  <textarea
                    id="mate-uber-p2"
                    rows={2}
                    placeholder="Escribe la lista de datos conocidos..."
                    value={answers.mate_uberP2}
                    onChange={(e) => onChange({ mate_uberP2: e.target.value })}
                    className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-blue-500 focus:ring focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            {/* Phase 2: La caja de herramientas */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                <span className="h-5 w-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs">2</span>
                <span>Fase 2: La Caja de Herramientas</span>
              </div>
              
              <div className="flex flex-col space-y-2">
                <label htmlFor="mate-uber-p3" className="text-xs font-semibold text-gray-700">
                  Pregunta 3: ¿Qué contenido matemático puede ayudarte a resolver el problema?
                </label>
                <input
                  type="text"
                  id="mate-uber-p3"
                  placeholder="Ej. Ecuaciones cuadráticas, multiplicación, álgebra básica..."
                  value={answers.mate_uberP3}
                  onChange={(e) => onChange({ mate_uberP3: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-blue-500 focus:ring focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Phase 3: Aplicación al mundo real */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                <span className="h-5 w-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs">3</span>
                <span>Fase 3: Aplicación al Mundo Real</span>
              </div>
              
              <p className="text-xs text-gray-500 leading-relaxed">
                Usa variables simbólicas. Si <strong>x</strong> es la cantidad de aumentos de $0.50, la nueva tarifa es <strong>4.00 + 0.50x</strong>, y la cantidad de viajes es <strong>120 - 10x</strong>. La ecuación de ingresos es: <code>(4.00 + 0.50x)(120 - 10x) = 495</code>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-2">
                  <label htmlFor="mate-uber-p4-des" className="text-xs font-semibold text-gray-700">
                    Desarrolla paso a paso (simplificación y factorización):
                  </label>
                  <textarea
                    id="mate-uber-p4-des"
                    rows={4}
                    placeholder="Ej. 480 - 40x + 60x - 5x² = 495..."
                    value={answers.mate_uberP4_desarrolla}
                    onChange={(e) => onChange({ mate_uberP4_desarrolla: e.target.value })}
                    className="border border-gray-300 rounded-xl px-4 py-2 text-xs font-mono focus:border-blue-500 focus:ring focus:ring-blue-100"
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <label htmlFor="mate-uber-p4-resp" className="text-xs font-semibold text-gray-700">
                    Responde (¿Cuáles son las tarifas y cantidades de viajes encontradas?):
                  </label>
                  <textarea
                    id="mate-uber-p4-resp"
                    rows={4}
                    placeholder="Ej. Opción 1: $4.50 con 110 viajes; Opción 2: $5.50 con 90 viajes..."
                    value={answers.mate_uberP4_responde}
                    onChange={(e) => onChange({ mate_uberP4_responde: e.target.value })}
                    className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-blue-500 focus:ring focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            {/* Phase 4: Validación */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="text-sm font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                <span className="h-5 w-5 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center text-xs">4</span>
                <span>Fase 4: Validación de Resultados</span>
              </div>
              
              <div className="flex flex-col space-y-2">
                <label htmlFor="mate-uber-p5" className="text-xs font-semibold text-gray-700">
                  Pregunta 5: ¿Qué relación identificaste entre la tarifa por viaje y la cantidad de viajes realizados?
                </label>
                <textarea
                  id="mate-uber-p5"
                  rows={2}
                  placeholder="Describe la relación entre las dos variables que cambian al mismo tiempo..."
                  value={answers.mate_uberP5}
                  onChange={(e) => onChange({ mate_uberP5: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-blue-500 focus:ring focus:ring-blue-100"
                />
              </div>
            </div>

            {/* RETO: Desgaste y Combustible */}
            <div className="space-y-4 pt-4 border-t border-gray-100 bg-red-50/50 p-4 rounded-xl border border-red-100">
              <div className="text-sm font-bold text-red-900 uppercase tracking-wider flex items-center gap-1.5">
                <Award className="h-4 w-4 text-red-600 animate-bounce" />
                <span>RETO: Desgaste y combustible del vehículo de Ernesto</span>
              </div>
              
              <p className="text-xs text-red-800 leading-relaxed">
                Ernesto calcula que cada viaje le cuesta aproximadamente <strong>$1.50</strong> en: gasolina, mantenimiento, aceite, llantas, y desgaste general del vehículo.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-2">
                  <label htmlFor="mate-reto-des" className="text-xs font-semibold text-red-950">
                    Desarrolla (Calcula la ganancia neta para cada opción):
                  </label>
                  <textarea
                    id="mate-reto-des"
                    rows={4}
                    placeholder="Ganancia neta = Ingreso total ($495) - Costos operativos..."
                    value={answers.mate_uberReto_desarrolla}
                    onChange={(e) => onChange({ mate_uberReto_desarrolla: e.target.value })}
                    className="border border-red-200 rounded-xl px-4 py-2 text-xs font-mono focus:border-red-500 focus:ring focus:ring-red-100"
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <label htmlFor="mate-reto-resp" className="text-xs font-semibold text-red-950">
                    Responde (¿Cuál estrategia deja mayor ganancia, de cuánto es la diferencia y cuál es más conveniente?):
                  </label>
                  <textarea
                    id="mate-reto-resp"
                    rows={4}
                    placeholder="Describe tus conclusiones basadas en cálculos..."
                    value={answers.mate_uberReto_responde}
                    onChange={(e) => onChange({ mate_uberReto_responde: e.target.value })}
                    className="border border-red-200 rounded-xl px-4 py-2 text-xs focus:border-red-500 focus:ring focus:ring-red-100"
                  />
                </div>
              </div>
            </div>

            {/* General Autoevaluación Difficulty slider 1-5 */}
            <div className="space-y-2 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider block">Dificultad general del tema de Matemática (1 al 5):</span>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    id={`btn-diff-mate-${val}`}
                    onClick={() => onChange({ mate_uberDificultad: val })}
                    className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all border ${
                      answers.mate_uberDificultad === val
                        ? 'bg-red-600 text-white border-red-700 scale-110 shadow-sm'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB: LECTURA */}
      {subTab === 'lectura' && (
        <div id="sub-lectura-content" className="space-y-8 animate-fade-in">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
              <div>
                <span className="text-xs px-2.5 py-0.5 bg-emerald-50 text-emerald-700 font-medium rounded-full border border-emerald-200 uppercase tracking-wider">
                  Área de Lectura
                </span>
                <h3 className="text-xl font-bold text-gray-950 mt-2">Lectura 1: Organizarse para el futuro</h3>
              </div>
              <BookOpen className="h-8 w-8 text-emerald-600 opacity-60" />
            </div>

            {/* Reading Text 1 */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-800 leading-relaxed space-y-3">
              <p className="italic text-xs text-gray-500">Adaptación de «The Definition and Selection of Key Competencies – Executive Summary» (OCDE, 2005)</p>
              <p>
                Toda persona debe orientar sus acciones hacia el futuro, lo que implica tener una actitud optimista, pero también mantener los «pies en la tierra», es decir, ser realista. Por esa razón, es necesario que cada uno de nosotros sea capaz de planificar y desarrollar sus actividades de tal manera que asegure, en la medida de lo posible, cumpla sus objetivos personales. En general, esto podría lograrse siguiendo estos pasos:
              </p>
              <ul className="list-disc list-inside space-y-1 font-medium text-xs text-indigo-950 pl-2">
                <li><strong>Paso 1:</strong> Definir un objetivo;</li>
                <li><strong>Paso 2:</strong> Identificar los recursos necesarios y los disponibles (por ejemplo, tiempo y dinero) para alcanzar el objetivo;</li>
                <li><strong>Paso 3:</strong> Identificar las habilidades que debes desarrollar para alcanzar el objetivo;</li>
                <li><strong>Paso 4:</strong> Organizar y ejecutar actividades para conseguir los recursos necesarios faltantes y desarrollar las habilidades que no tengas;</li>
                <li><strong>Paso 5:</strong> Organizar y ejecutar actividades para alcanzar el objetivo;</li>
                <li><strong>Paso 6:</strong> Aprender de las acciones pasadas, proyectando resultados futuros;</li>
                <li><strong>Paso 7:</strong> Supervisar el progreso de las actividades, realizando los ajustes necesarios a medida que se desarrolla el proyecto.</li>
              </ul>
            </div>

            {/* Questions for Lectura 1 */}
            <div className="space-y-4">
              <div className="flex flex-col space-y-2">
                <label htmlFor="lectura-p1" className="text-xs font-semibold text-gray-700">
                  Pregunta 1: Según el texto, ¿qué actitudes deben equilibrarse para orientar las acciones hacia el futuro?
                </label>
                <textarea
                  id="lectura-p1"
                  rows={2}
                  placeholder="Escribe las actitudes mencionadas..."
                  value={answers.lecturaP1}
                  onChange={(e) => onChange({ lecturaP1: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-emerald-500 focus:ring focus:ring-emerald-100"
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="lectura-p2" className="text-xs font-semibold text-gray-700">
                  Pregunta 2: ¿Cómo los pasos 6 y 7 permiten evitar errores en el futuro?
                </label>
                <textarea
                  id="lectura-p2"
                  rows={2}
                  placeholder="Explica el funcionamiento de los pasos 6 y 7..."
                  value={answers.lecturaP2}
                  onChange={(e) => onChange({ lecturaP2: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-emerald-500 focus:ring focus:ring-emerald-100"
                />
              </div>
            </div>

            {/* Reading Text 2: Los panes de Irene */}
            <div className="border-t border-gray-100 pt-6 space-y-4">
              <h4 className="text-lg font-bold text-gray-950">Lectura 2: Los panes de Irene</h4>
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-800 leading-relaxed space-y-3">
                <p>
                  Tras leer «Organizarse para el futuro», a tu amiga Irene se le ocurrió la idea de seguir los pasos de ese texto para vender panes con pollo fuera de su casa. Hizo una lista de los ingredientes que necesitaba para cocinar (como pollo y pan) y de otros materiales necesarios (como bolsas para empacarlos), y los compró con sus ahorros. En su opinión, no le faltaban habilidades o recursos para alcanzar su objetivo, así que se concentró en cocinar siguiendo las indicaciones de una receta que encontró en internet.
                </p>
                <p>
                  El primer día de venta, todos sus compañeros de la escuela y sus vecinos le compraron, de forma tal que Irene se entusiasmó mucho con la idea de hacer un negocio rentable de venta de panes con pollo. Sin embargo, el siguiente día apenas vendió. Le preguntó la razón a algunos de sus compañeros, que le habían comprado el primer día pero no lo hicieron el segundo. Ellos le respondieron que los panes estaban demasiado salados para su gusto. Irene se desanimó mucho al escucharlo, así que dejó de preparar y vender panes con pollo.
                </p>
              </div>
            </div>

            {/* Questions for Lectura 2 */}
            <div className="space-y-4">
              <div className="flex flex-col space-y-2">
                <span className="text-xs font-semibold text-gray-700 block">Pregunta 3: ¿Qué tipo de texto es el anterior («Los panes de Irene»)?</span>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { key: 'A', val: 'A. Narrativo' },
                    { key: 'B', val: 'B. Expositivo' },
                    { key: 'C', val: 'C. Descriptivo' },
                    { key: 'D', val: 'D. Argumentativo' }
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      id={`btn-lectura-p3-${opt.key}`}
                      onClick={() => onChange({ lecturaP3: opt.key })}
                      className={`py-2 px-3 border rounded-xl text-xs font-medium transition-all ${
                        answers.lecturaP3 === opt.key
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-bold shadow-sm'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {opt.val}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="lectura-p4" className="text-xs font-semibold text-gray-700">
                  Pregunta 4: ¿Qué características de ese tipo de texto tiene «Los panes de Irene»?
                </label>
                <textarea
                  id="lectura-p4"
                  rows={2}
                  placeholder="Describe las características narrativas del relato..."
                  value={answers.lecturaP4}
                  onChange={(e) => onChange({ lecturaP4: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-emerald-500 focus:ring focus:ring-emerald-100"
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="lectura-p5" className="text-xs font-semibold text-gray-700">
                  Pregunta 5: ¿Qué pasos del texto «Organizarse para el futuro» debería aplicar Irene para continuar con su negocio de panes con pollo?
                </label>
                <input
                  type="text"
                  id="lectura-p5"
                  placeholder="Ej. Pasos 6 y 7, porque..."
                  value={answers.lecturaP5}
                  onChange={(e) => onChange({ lecturaP5: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-emerald-500 focus:ring focus:ring-emerald-100"
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="lectura-p6" className="text-xs font-semibold text-gray-700">
                  Pregunta 6: Explica cómo llegaste a la respuesta de la pregunta anterior (Reflexión metacognitiva).
                </label>
                <textarea
                  id="lectura-p6"
                  rows={2}
                  placeholder="Describe los pasos mentales que realizaste para comparar ambos textos..."
                  value={answers.lecturaP6}
                  onChange={(e) => onChange({ lecturaP6: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-emerald-500 focus:ring focus:ring-emerald-100"
                />
              </div>
            </div>

            {/* General Autoevaluación Difficulty slider 1-5 */}
            <div className="space-y-2 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider block">Dificultad general de Lectura (1 al 5):</span>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    id={`btn-diff-lectura-${val}`}
                    onClick={() => onChange({ lecturaDificultad: val })}
                    className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all border ${
                      answers.lecturaDificultad === val
                        ? 'bg-emerald-600 text-white border-emerald-700 scale-110 shadow-sm'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB: CIENCIA */}
      {subTab === 'ciencia' && (
        <div id="sub-ciencia-content" className="space-y-8 animate-fade-in">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-gray-100 pb-4">
              <div>
                <span className="text-xs px-2.5 py-0.5 bg-sky-50 text-sky-700 font-medium rounded-full border border-sky-200 uppercase tracking-wider">
                  Área de Ciencia
                </span>
                <h3 className="text-xl font-bold text-gray-950 mt-2">El clima y los datos (Efecto Invernadero)</h3>
              </div>
              <BarChart2 className="h-8 w-8 text-sky-600 opacity-60" />
            </div>

            {/* Reading Text Science */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-gray-800 leading-relaxed space-y-3">
              <p>
                <strong>Carlos y Ana</strong>, estudiantes de noveno grado del Centro Escolar Maquilishuat, están preparando un proyecto sobre cambio climático antropogénico. Encuentran una gráfica con datos globales (1880 a 2000):
              </p>
              <ul className="list-disc list-inside space-y-1 text-xs text-gray-700">
                <li><strong>Primer dato (línea azul continua)</strong>: Aumento de concentración de CO₂ (ppm) en la atmósfera.</li>
                <li><strong>Segundo dato (línea naranja punteada)</strong>: Variación de la temperatura media global de la Tierra.</li>
              </ul>
              <p>
                <strong>Carlos concluye:</strong> «Es evidente que cualquier aumento o disminución de la temperatura de la Tierra en las últimas décadas está dictado únicamente por la cantidad de emisiones de CO₂».
              </p>
              <p>
                <strong>Ana responde:</strong> «Tu conclusión no es del todo exacta. Hay una parte de los datos históricos que contradice tu afirmación, específicamente el <strong>período de divergencia (1940-1970)</strong>».
              </p>
            </div>

            {/* ILLUSTRATION: CO₂ vs. Temperature Anomaly Chart */}
            <div className="border border-sky-100 rounded-2xl p-5 bg-sky-50/40">
              <h4 className="text-xs font-bold text-sky-950 mb-3 flex items-center gap-1.5 uppercase tracking-wide">
                <BarChart2 className="h-4 w-4 text-sky-600 animate-pulse" />
                <span>Ilustración del Cuadernillo: Concentración de CO₂ vs. Anomalía de Temperatura</span>
              </h4>

              <div className="relative w-full overflow-x-auto bg-white border border-gray-150 rounded-xl p-4 shadow-inner">
                <div className="min-w-[550px] h-[320px] mx-auto">
                  <svg viewBox="0 0 600 320" className="w-full h-full select-none" xmlns="http://www.w3.org/2000/svg">
                    {/* Definitions */}
                    <defs>
                      <linearGradient id="co2Gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563eb" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Chart Background Grid */}
                    {/* Horizontal Grid Lines */}
                    {[35, 79, 123, 167, 211, 255].map((yVal, idx) => (
                      <line key={`grid-h-${idx}`} x1="55" y1={yVal} x2="545" y2={yVal} stroke="#f3f4f6" strokeWidth="1" />
                    ))}
                    
                    {/* Vertical Grid Lines for Years */}
                    {[
                      { x: 55, year: '1880' },
                      { x: 136.7, year: '1900' },
                      { x: 218.3, year: '1920' },
                      { x: 300, year: '1940' },
                      { x: 381.7, year: '1960' },
                      { x: 422.5, year: '1970' },
                      { x: 463.3, year: '1980' },
                      { x: 545, year: '2000' }
                    ].map((pt, idx) => (
                      <g key={`grid-v-${idx}`}>
                        <line x1={pt.x} y1="35" x2={pt.x} y2="255" stroke="#f3f4f6" strokeWidth="1" />
                        <text x={pt.x} y="275" fill="#4b5563" fontSize="10" fontWeight="bold" textAnchor="middle">
                          {pt.year}
                        </text>
                      </g>
                    ))}

                    {/* Baseline 0.0 °C for Temperature Anomaly */}
                    <line x1="55" y1="181.7" x2="545" y2="181.7" stroke="#9ca3af" strokeWidth="1.2" strokeDasharray="3 3" />
                    <text x="500" y="176" fill="#6b7280" fontSize="9" textAnchor="end" className="italic">
                      Línea base (0.0 °C)
                    </text>

                    {/* 1. CO2 Area & Line (Solid Blue) */}
                    <path
                      d="M 55 230.8 L 136.7 222.0 L 218.3 204.4 L 300 186.8 L 381.7 173.6 L 422.5 156.0 L 463.3 129.6 L 545 59.2"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="2.5"
                    />
                    
                    {/* CO2 Area under curve */}
                    <path
                      d="M 55 230.8 L 136.7 222.0 L 218.3 204.4 L 300 186.8 L 381.7 173.6 L 422.5 156.0 L 463.3 129.6 L 545 59.2 L 545 255 L 55 255 Z"
                      fill="url(#co2Gradient)"
                    />

                    {/* 2. Temperature Anomaly Line (Dashed Orange) */}
                    <path
                      d="M 55 218.4 L 136.7 209.2 L 218.3 227.6 L 300 163.4 L 381.7 176.2 L 422.5 181.7 L 463.3 135.9 L 545 80.9"
                      fill="none"
                      stroke="#ea580c"
                      strokeWidth="2.5"
                      strokeDasharray="5 4"
                    />

                    {/* Divergence Period Highlight (Circle/Ellipse) */}
                    <ellipse cx="361.2" cy="172.5" rx="68" ry="32" stroke="#4b5563" strokeWidth="2" strokeDasharray="4 3" fill="rgba(75, 85, 99, 0.06)" />
                    
                    {/* Anchor Indicator pointing to the ellipse */}
                    <path d="M 330 140 L 300 110" stroke="#374151" strokeWidth="1" />
                    <text x="295" y="106" fill="#374151" fontSize="10" fontWeight="bold" textAnchor="end">
                      Período de Divergencia (1940-1970)
                    </text>

                    {/* Data Points Markers: CO2 (Blue Circles) */}
                    {[
                      { x: 55, y: 230.8, val: '291 ppm' },
                      { x: 300, y: 186.8, val: '311 ppm', labelUp: true },
                      { x: 422.5, y: 156, val: '325 ppm', labelUp: true },
                      { x: 545, y: 59.2, val: '369 ppm' }
                    ].map((pt, idx) => (
                      <g key={`co2-pt-${idx}`}>
                        <circle cx={pt.x} cy={pt.y} r="4" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
                        <text x={pt.x} y={pt.labelUp ? pt.y - 10 : pt.y + 15} fill="#1d4ed8" fontSize="9" fontWeight="bold" textAnchor="middle">
                          {pt.val}
                        </text>
                      </g>
                    ))}

                    {/* Data Points Markers: Temp (Orange Triangles) */}
                    {[
                      { x: 55, y: 218.4, val: '-0.2 °C' },
                      { x: 300, y: 163.4, val: '+0.1 °C', labelUp: true },
                      { x: 422.5, y: 181.7, val: '0.0 °C' },
                      { x: 545, y: 80.9, val: '+0.55 °C' }
                    ].map((pt, idx) => (
                      <g key={`temp-pt-${idx}`}>
                        <polygon points={`${pt.x},${pt.y - 4} ${pt.x - 4},${pt.y + 4} ${pt.x + 4},${pt.y + 4}`} fill="#ea580c" stroke="#ffffff" strokeWidth="1" />
                        <text x={pt.x} y={pt.labelUp ? pt.y - 10 : pt.y + 14} fill="#c2410c" fontSize="9" fontWeight="bold" textAnchor="middle">
                          {pt.val}
                        </text>
                      </g>
                    ))}

                    {/* Left Y-Axis (CO₂ Concentrations) */}
                    <g>
                      <line x1="55" y1="35" x2="55" y2="255" stroke="#9ca3af" strokeWidth="1.5" />
                      <text x="45" y="39" fill="#1e40af" fontSize="9" fontWeight="bold" textAnchor="end">380</text>
                      <text x="45" y="83" fill="#1e40af" fontSize="9" fontWeight="bold" textAnchor="end">360</text>
                      <text x="45" y="127" fill="#1e40af" fontSize="9" fontWeight="bold" textAnchor="end">340</text>
                      <text x="45" y="171" fill="#1e40af" fontSize="9" fontWeight="bold" textAnchor="end">320</text>
                      <text x="45" y="215" fill="#1e40af" fontSize="9" fontWeight="bold" textAnchor="end">300</text>
                      <text x="45" y="259" fill="#1e40af" fontSize="9" fontWeight="bold" textAnchor="end">280</text>
                      {/* Vertical Title Left Axis */}
                      <text x="14" y="145" fill="#1e40af" fontSize="9" fontWeight="bold" transform="rotate(-90, 14, 145)" textAnchor="middle">
                        Conc. CO₂ (ppm)
                      </text>
                    </g>

                    {/* Right Y-Axis (Temperature Anomalies) */}
                    <g>
                      <line x1="545" y1="35" x2="545" y2="255" stroke="#9ca3af" strokeWidth="1.5" />
                      <text x="553" y="39" fill="#c2410c" fontSize="9" fontWeight="bold" textAnchor="start">+0.8 °C</text>
                      <text x="553" y="75.7" fill="#c2410c" fontSize="9" fontWeight="bold" textAnchor="start">+0.6 °C</text>
                      <text x="553" y="112.3" fill="#c2410c" fontSize="9" fontWeight="bold" textAnchor="start">+0.4 °C</text>
                      <text x="553" y="149" fill="#c2410c" fontSize="9" fontWeight="bold" textAnchor="start">+0.2 °C</text>
                      <text x="553" y="185.7" fill="#c2410c" fontSize="9" fontWeight="bold" textAnchor="start">0.0 °C</text>
                      <text x="553" y="222.3" fill="#c2410c" fontSize="9" fontWeight="bold" textAnchor="start">-0.2 °C</text>
                      <text x="553" y="259" fill="#c2410c" fontSize="9" fontWeight="bold" textAnchor="start">-0.4 °C</text>
                      {/* Vertical Title Right Axis */}
                      <text x="586" y="145" fill="#c2410c" fontSize="9" fontWeight="bold" transform="rotate(90, 586, 145)" textAnchor="middle">
                        Anomalía Temp (°C)
                      </text>
                    </g>
                  </svg>
                </div>
              </div>

              {/* Legends explanation below chart */}
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 justify-center text-xs font-semibold text-gray-700">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-0.5 bg-[#2563eb] inline-block"></span>
                  <span className="w-1.5 h-1.5 bg-[#2563eb] rounded-full -ml-3 mr-1"></span>
                  <span>Línea azul sólida: Concentración de CO₂ (ppm)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-0.5 border-t border-dashed border-[#ea580c] inline-block"></span>
                  <span className="w-2 h-2 bg-[#ea580c] rotate-45 -ml-3.5 mr-1"></span>
                  <span>Línea naranja discontinua: Anomalía de Temperatura (°C)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 border-2 border-dashed border-[#4b5563] rounded-full inline-block bg-gray-200/20"></span>
                  <span>Círculo gris: Período de divergencia</span>
                </div>
              </div>
            </div>

            {/* Questions for Ciencia */}
            <div className="space-y-4">
              <div className="flex flex-col space-y-2">
                <label htmlFor="ciencia-p1" className="text-xs font-semibold text-gray-700">
                  Pregunta 1: ¿Cuál es el punto principal de desacuerdo entre la conclusión de Carlos y la observación de Ana?
                </label>
                <textarea
                  id="ciencia-p1"
                  rows={2}
                  placeholder="Describe el desacuerdo principal..."
                  value={answers.cienciaP1}
                  onChange={(e) => onChange({ cienciaP1: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-sky-500 focus:ring focus:ring-sky-100"
                />
              </div>

              <div className="flex flex-col space-y-2">
                <span className="text-xs font-semibold text-gray-700 block">Pregunta 2: ¿Cuál de los siguientes principios científicos permite analizar mejor esta gráfica?</span>
                <div className="flex flex-col space-y-2">
                  {[
                    { key: 'A', val: 'A. La observación de patrones y tendencias históricas.' },
                    { key: 'B', val: 'B. El principio de equilibrio hidrostático en la composición química de los océanos.' },
                    { key: 'C', val: 'C. El estudio de la variabilidad barométrica local basado en presión internacional.' }
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      id={`btn-ciencia-p2-${opt.key}`}
                      onClick={() => onChange({ cienciaP2: opt.key })}
                      className={`text-left p-2.5 border rounded-xl text-xs font-medium transition-all ${
                        answers.cienciaP2 === opt.key
                          ? 'bg-sky-50 border-sky-500 text-sky-800 font-bold shadow-sm'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {opt.val}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="ciencia-p3" className="text-xs font-semibold text-gray-700">
                  Pregunta 3: Observa el «período de divergencia» (1940-1970) resaltado en el círculo gris de la gráfica. ¿Qué sucede con la línea azul continua (CO₂) y la línea naranja punteada (temperatura) durante esos años específicos?
                </label>
                <textarea
                  id="ciencia-p3"
                  rows={2}
                  placeholder="Describe el comportamiento de ambas líneas entre 1940 y 1970..."
                  value={answers.cienciaP3}
                  onChange={(e) => onChange({ cienciaP3: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-sky-500 focus:ring focus:ring-sky-100"
                />
              </div>

              <div className="flex flex-col space-y-2">
                <span className="text-xs font-semibold text-gray-700 block">Pregunta 4: ¿En qué valor de concentración de CO₂ (ppm) se encontraba la atmósfera en el año 1940?</span>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['291 ppm', '311 ppm', '317 ppm', '369 ppm'].map((opt) => {
                    const letter = opt.substring(0, 1) === '2' ? 'A' : opt.substring(0, 1) === '3' && opt.includes('11') ? 'B' : opt.includes('17') ? 'C' : 'D';
                    return (
                      <button
                        key={letter}
                        id={`btn-ciencia-p4-${letter}`}
                        onClick={() => onChange({ cienciaP4: letter })}
                        className={`py-2 px-3 border rounded-xl text-xs font-medium transition-all ${
                          answers.cienciaP4 === letter
                            ? 'bg-sky-50 border-sky-500 text-sky-700 font-bold shadow-sm'
                            : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {letter}) {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <span className="text-xs font-semibold text-gray-700 block">Pregunta 5: Según el gráfico, ¿qué evidencia numérica entre 1940 y 1970 le da la razón a Ana?</span>
                <div className="flex flex-col space-y-2">
                  {[
                    { key: 'A', val: 'A) El CO₂ aumentó de 311 a 325 ppm, pero la temperatura bajó de 0.1 a 0.0 °C.' },
                    { key: 'B', val: 'B) Tanto el CO₂ como la temperatura subieron constantemente de 1880 a 2000.' },
                    { key: 'C', val: 'C) En el año 1900 la temperatura era de -0.3 °C, la más baja de la historia.' },
                    { key: 'D', val: 'D) La temperatura alcanzó su punto máximo de 0.4 °C en el año 1980.' }
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      id={`btn-ciencia-p5-${opt.key}`}
                      onClick={() => onChange({ cienciaP5: opt.key })}
                      className={`text-left p-2.5 border rounded-xl text-xs font-medium transition-all ${
                        answers.cienciaP5 === opt.key
                          ? 'bg-sky-50 border-sky-500 text-sky-800 font-bold shadow-sm'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {opt.val}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <span className="text-xs font-semibold text-gray-700 block">Pregunta 6: Si seguimos la «tendencia general» de la gráfica, ¿qué se puede concluir sobre la relación a largo plazo (1880-2000) entre ambas variables?</span>
                <div className="flex flex-col space-y-2">
                  {[
                    { key: 'A', val: 'A) Ausencia de causalidad estadística entre la concentración de gases de efecto invernadero y la oscilación térmica.' },
                    { key: 'B', val: 'B) A pesar de fluctuaciones temporales, ambas muestran una tendencia ascendente clara.' },
                    { key: 'C', val: 'C) Dependencia inversa de la anomalía térmica respecto a la reducción en la tasa de emisiones.' },
                    { key: 'D', val: 'D) Regresión significativa y descenso de los niveles de carbono atmosférico tras el cierre de 1990.' }
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      id={`btn-ciencia-p6-${opt.key}`}
                      onClick={() => onChange({ cienciaP6: opt.key })}
                      className={`text-left p-2.5 border rounded-xl text-xs font-medium transition-all ${
                        answers.cienciaP6 === opt.key
                          ? 'bg-sky-50 border-sky-500 text-sky-800 font-bold shadow-sm'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {opt.val}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <span className="text-xs font-semibold text-gray-700 block">Pregunta 7: ¿Qué función cumple el círculo gris etiquetado como «período de divergencia» en esta herramienta científica?</span>
                <div className="flex flex-col space-y-2">
                  {[
                    { key: 'A', val: 'A) Desestimación de registros por falta de relevancia estadística en el modelo global.' },
                    { key: 'B', val: 'B) Evidencia concluyente de la estabilización del forzamiento radiativo.' },
                    { key: 'C', val: 'C) Señalar una excepción que obliga a pensar en otras variables además del CO₂.' },
                    { key: 'D', val: 'D) Marcador cronológico que indica la estandarización y calibración de instrumentos.' }
                  ].map((opt) => (
                    <button
                      key={opt.key}
                      id={`btn-ciencia-p7-${opt.key}`}
                      onClick={() => onChange({ cienciaP7: opt.key })}
                      className={`text-left p-2.5 border rounded-xl text-xs font-medium transition-all ${
                        answers.cienciaP7 === opt.key
                          ? 'bg-sky-50 border-sky-500 text-sky-800 font-bold shadow-sm'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {opt.val}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="ciencia-p8" className="text-xs font-semibold text-gray-700">
                  Pregunta 8: Basándote en la gráfica, explica con tus palabras: ¿Por qué no se puede decir que el CO₂ es el «único» factor que dicta la temperatura año tras año?
                </label>
                <textarea
                  id="ciencia-p8"
                  rows={2}
                  placeholder="Explica la multicausalidad o por qué no coinciden exactamente año tras año..."
                  value={answers.cienciaP8}
                  onChange={(e) => onChange({ cienciaP8: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-sky-500 focus:ring focus:ring-sky-100"
                />
              </div>

              <div className="flex flex-col space-y-2">
                <label htmlFor="ciencia-p9" className="text-xs font-semibold text-gray-700">
                  Pregunta 9: ¿Qué parte del texto o gráfico te ayudó más a responder?
                </label>
                <textarea
                  id="ciencia-p9"
                  rows={2}
                  placeholder="Ej. Las etiquetas del gráfico, el círculo gris, etc..."
                  value={answers.cienciaP9}
                  onChange={(e) => onChange({ cienciaP9: e.target.value })}
                  className="border border-gray-300 rounded-xl px-4 py-2 text-xs focus:border-sky-500 focus:ring focus:ring-sky-100"
                />
              </div>
            </div>

            {/* General Autoevaluación Difficulty slider 1-5 */}
            <div className="space-y-2 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider block">Dificultad general de Ciencia (1 al 5):</span>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    id={`btn-diff-ciencia-${val}`}
                    onClick={() => onChange({ cienciaDificultad: val })}
                    className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all border ${
                      answers.cienciaDificultad === val
                        ? 'bg-sky-600 text-white border-sky-700 scale-110 shadow-sm'
                        : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-white/20">
        <button
          id="btn-pratica-prev"
          onClick={onPrev}
          className="px-5 py-2.5 bg-white/60 hover:bg-white/80 border border-white/40 text-slate-800 text-sm font-bold rounded-xl transition-all cursor-pointer shadow-sm"
        >
          Atrás
        </button>

        <button
          id="btn-pratica-next"
          onClick={onNext}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-all shadow-md cursor-pointer hover:shadow-indigo-500/30"
        >
          Siguiente: Franja Socioemocional
        </button>
      </div>
    </div>
  );
}
