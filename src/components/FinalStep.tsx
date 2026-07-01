import React, { useState } from 'react';
import { AnswersData } from '../types';
import { 
  Award, 
  CheckCircle, 
  RefreshCw, 
  Sparkles, 
  Download, 
  FileJson,
  Check
} from 'lucide-react';

interface FinalStepProps {
  studentName: string;
  answers: AnswersData;
  onPrev: () => void;
  onReset: () => void;
}

const CORRECT_ANSWERS = {
  lecturaP3: 'A',
  cienciaP2: 'A',
  cienciaP4: 'B',
  cienciaP5: 'A',
  cienciaP6: 'B',
  cienciaP7: 'C'
};

const MC_LABELS: Record<string, { q: string, options: Record<string, string> }> = {
  lecturaP3: {
    q: "Lectura P3: ¿Qué tipo de texto es «Los panes de Irene»?",
    options: { A: "A. Narrativo", B: "B. Argumentativo", C: "C. Expositivo", D: "D. Descriptivo" }
  },
  cienciaP2: {
    q: "Ciencia P2: ¿Cuál es el principio en el que se basa la teoría del calentamiento global antropogénico?",
    options: { A: "A. La observación de patrones y tendencias históricas.", B: "B. La suposición de que los niveles de CO₂ siempre han sido constantes.", C: "C. La relación directa entre la cantidad de CO₂ en la atmósfera y la temperatura global." }
  },
  cienciaP4: {
    q: "Ciencia P4: Identifica el valor aproximado de la concentración de CO₂ para el año 1940.",
    options: { A: "A. 291 ppm", B: "B. 311 ppm", C: "C. 317 ppm", D: "D. 369 ppm" }
  },
  cienciaP5: {
    q: "Ciencia P5: Identifica la evidencia en la gráfica que sirva para refutar la afirmación de que el CO₂ es el único factor de la temperatura.",
    options: { A: "A. El CO₂ aumentó de 311 a 325 ppm, pero la temperatura bajó de 0.1 a 0.0 °C.", B: "B. El CO₂ bajó, pero la temperatura subió.", C: "C. Ambas líneas se mantuvieron completamente paralelas.", D: "D. No hay ninguna evidencia en la gráfica." }
  },
  cienciaP6: {
    q: "Ciencia P6: Compara la relación a largo plazo entre la concentración de CO₂ y la anomalía de temperatura global.",
    options: { A: "A. No existe ninguna relación clara a largo plazo.", B: "B. A pesar de fluctuaciones temporales, ambas muestran una tendencia ascendente clara.", C: "C. La temperatura sube pero el CO₂ baja a largo plazo.", D: "D. Ambas variables muestran una tendencia descendente continua." }
  },
  cienciaP7: {
    q: "Ciencia P7: ¿Con qué propósito se ha colocado el círculo gris en la gráfica?",
    options: { A: "A. Para resaltar el año de mayor calentamiento de la historia.", B: "B. Para demostrar que la teoría del calentamiento global es falsa.", C: "C. Para señalar una excepción que obliga a pensar en otras variables además del CO₂.", D: "D. Para adornar la gráfica sin ningún propósito real." }
  }
};

export default function FinalStep({
  studentName,
  answers,
  onPrev,
  onReset
}: FinalStepProps) {
  const [downloaded, setDownloaded] = useState(false);

  // Auto-grading calculations
  let correctCount = 0;
  const detailList = Object.entries(CORRECT_ANSWERS).map(([key, correctValue]) => {
    const studentAns = answers[key as keyof AnswersData] as string;
    const isCorrect = studentAns === correctValue;
    if (isCorrect) correctCount++;
    
    const questionInfo = MC_LABELS[key];
    return {
      id_pregunta: key,
      pregunta: questionInfo?.q || key,
      seleccion_estudiante: studentAns || "Sin respuesta",
      seleccion_estudiante_texto: studentAns ? (questionInfo?.options[studentAns] || studentAns) : "Sin respuesta",
      respuesta_correcta: correctValue,
      respuesta_correcta_texto: questionInfo?.options[correctValue] || correctValue,
      resultado: isCorrect ? "CORRECTO" : "INCORRECTO"
    };
  });

  const scoreBase10 = ((correctCount / 6) * 10).toFixed(1);

  // Structured report JSON for Gustavo Pérez's iPad
  const reportJson = {
    info_general: {
      estudiante: studentName,
      fecha_entrega: new Date().toISOString(),
      centro_escolar: "Centro Escolar Napoleón Ríos",
      docente: "Prof. Gustavo Pérez",
      grado_seccion: "9o Grado B",
      jornada: "Jornada 4 - Aprendamos a Estudiar (Junio 2026)"
    },
    calificacion_automatica: {
      nota_opcion_multiple_base_10: parseFloat(scoreBase10),
      preguntas_correctas: correctCount,
      preguntas_incorrectas: 6 - correctCount,
      total_preguntas_opcion_multiple: 6,
      detalle_calificacion: detailList
    },
    respuestas_abiertas_pendientes_revision: {
      actividad_inicio: {
        juicio_inicial: {
          pregunta: "Juicio inicial sobre la noticia del cultivo del cacao.",
          respuesta_estudiante: answers.inicio_juicioInicial,
          orientacion_docente_o_respuesta_sugerida: "Criterio de evaluación: Identificar si el estudiante emitió un juicio rápido de falsedad o veracidad de forma precipitada basándose en opiniones sin evidencia formal previa."
        },
        juicio_final: {
          pregunta: "Juicio final tras analizar los datos reales del censo de agricultura.",
          respuesta_estudiante: answers.inicio_juicioFinal,
          orientacion_docente_o_respuesta_sugerida: "Criterio de evaluación: Evaluar si el estudiante demuestra pensamiento crítico ajustando o fundamentando su postura basándose en los datos oficiales provistos (ej. el incremento real de manzanas de cacao sembradas de 2,217 a 3,456 manzanas en la zona oriental)."
        },
        muestra_parcial_reflexion: {
          pregunta: "¿Qué significa reflexionar sobre 'muestra parcial'?",
          respuesta_estudiante: answers.inicio_muestraParcial,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Significa comprender que un solo dato aislado o un caso local (como una noticia de una sola zona) no representa la realidad completa de todo un país o sector, y que es un error generalizar a partir de muestras sesgadas o incompletas."
        },
        ejemplos_cotidianos: {
          pregunta: "Ejemplos cotidianos de juzgar sin ver la información completa.",
          respuesta_estudiante: answers.inicio_ejemplosCotidianos,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Ejemplos admisibles son: creer rumores de redes sociales (TikTok/WhatsApp) sin verificar con fuentes confiables, calificar un servicio por una sola experiencia aislada, o tomar decisiones de compra basadas únicamente en la publicidad de la marca."
        },
        juzgar_sin_evidencia: {
          pregunta: "¿Qué consecuencias tiene juzgar sin evidencia en el ámbito de estudio?",
          respuesta_estudiante: answers.inicio_juzgarSinEvidencia,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Lleva a tomar decisiones erróneas, creer en noticias falsas, cometer injusticias, propagar prejuicios y perjudicar el aprendizaje objetivo basado en hechos comprobados."
        }
      },
      matematicas: {
        mate_ejemplo_panes_p3: {
          pregunta: "P3 Panes de María: ¿Qué opción genera más ingresos y por qué?",
          respuesta_estudiante: answers.mate_ejemploP3,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: El combo de panes con refresco genera $5.00 más de ingresos. Justificación: Venta individual genera $100.00 en promedio (2.50 × 40 = 100). Venta en combo genera $105.00 (3.00 × 35 = 105). Diferencia: 105 - 100 = $5.00."
        },
        mate_uber_p1_que_pide: {
          pregunta: "P1 Ernesto: ¿Qué es lo que se pide calcular?",
          respuesta_estudiante: answers.mate_uberP1,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Se pide calcular y determinar la tarifa de viaje más conveniente para Ernesto, analizando los ingresos totales, el desgaste físico y los costos de mantenimiento del vehículo."
        },
        mate_uber_p2_datos: {
          pregunta: "P2 Ernesto: Identificación de datos de la ecuación.",
          respuesta_estudiante: answers.mate_uberP2,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Tarifa inicial = $4.00, Viajes promedio = 120, Aumento de tarifa por unidad x = 0.50x, Pérdida de viajes = -10x, Ingreso meta solicitado = $495.00."
        },
        mate_uber_p3_contenido: {
          pregunta: "P3 Ernesto: Explicación del contenido de la ecuación (4.00 + 0.50x)(120 - 10x) = 495.",
          respuesta_estudiante: answers.mate_uberP3,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Representa el producto del nuevo precio o tarifa del viaje (4.00 + 0.50x) multiplicado por el nuevo número total de viajes realizados (120 - 10x), igualado al ingreso total deseado de $495.00."
        },
        mate_uber_p4_desarrollo: {
          pregunta: "P4 Ernesto: Resolución algebraica paso a paso de la ecuación.",
          respuesta_estudiante: answers.mate_uberP4_desarrolla,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Desarrollo esperado: 1) Multiplicar: 480 - 40x + 60x - 5x² = 495; 2) Ordenar: -5x² + 20x + 480 = 495; 3) Restar 495: -5x² + 20x - 15 = 0; 4) Simplificar dividiendo entre -5: x² - 4x + 3 = 0; 5) Factorizar: (x - 1)(x - 3) = 0. Soluciones: x = 1 o x = 3."
        },
        mate_uber_p4_respuesta: {
          pregunta: "P4 Ernesto: Valores obtenidos para x, tarifas y viajes asociados.",
          respuesta_estudiante: answers.mate_uberP4_responde,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Opción 1 (x=1): Tarifa de $4.50 con 110 viajes (4.50 × 110 = $495). Opción 2 (x=3): Tarifa de $5.50 con 90 viajes (5.50 × 90 = $495). Ambos valores de x satisfacen el ingreso de $495.00."
        },
        mate_uber_p5_relacion: {
          pregunta: "P5 Ernesto: Relación entre el aumento de tarifa y la demanda de viajes.",
          respuesta_estudiante: answers.mate_uberP5,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Existe una relación inversa lineal o decreciente. A mayor incremento en la tarifa del viaje, disminuye la cantidad de viajes que los pasajeros están dispuestos a realizar (por cada $0.50 de aumento se pierden 10 viajes)."
        },
        mate_uber_reto_desarrollo: {
          pregunta: "Reto Ernesto: Cálculos de costo de mantenimiento y ganancia neta.",
          respuesta_estudiante: answers.mate_uberReto_desarrolla,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Cálculo de ganancia neta (Ingreso - Costo): 1) Para Opción 1 ($4.50, 110 viajes): Costo operativo = 110 × 1.50 = $165.00. Ganancia neta = 495 - 165 = $330.00. 2) Para Opción 2 ($5.50, 90 viajes): Costo operativo = 90 × 1.50 = $135.00. Ganancia neta = 495 - 135 = $360.00."
        },
        mate_uber_reto_respuesta: {
          pregunta: "Reto Ernesto: Conclusión de tarifa más conveniente fundamentada.",
          respuesta_estudiante: answers.mate_uberReto_responde,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Ernesto debe elegir la Opción 2 ($5.50 por pasaje y 90 viajes). Genera $30.00 más de ganancia neta real ($360.00 vs $330.00), reduce el número de viajes en un 18% (ahorro de combustible, llantas, mantenimiento) y reduce su desgaste físico."
        },
        dificultad_autorreportada_1_al_5: {
          pregunta: "Autoevaluación de dificultad en matemáticas.",
          respuesta_estudiante: answers.mate_uberDificultad,
          orientacion_docente_o_respuesta_sugerida: "Criterio de evaluación: Valor subjetivo del estudiante (1-5) para medir su nivel de confianza y percepción de dificultad del tema."
        }
      },
      lectura: {
        lectura_p1_actitudes_equilibrar: {
          pregunta: "P1 Lectura: ¿Qué actitudes debe equilibrar una persona emprendedora y por qué?",
          respuesta_estudiante: answers.lecturaP1,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Debe equilibrar el optimismo y entusiasmo (indispensables para iniciar y motivarse) con el realismo y objetividad de tener los 'pies en la tierra' (para prever riesgos, analizar costos y tomar decisiones basadas en datos concretos y no en ilusiones)."
        },
        lectura_p2_pasos_6_7: {
          pregunta: "P2 Lectura: Relación entre el Paso 6 (reflexión sobre el error) y el Paso 7 (hacer ajustes).",
          respuesta_estudiante: answers.lecturaP2,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: El Paso 6 analiza y reflexiona críticamente para entender el origen de un error cometido en el pasado (ej. la comida salada), mientras que el Paso 7 permite reaccionar de inmediato ejecutando cambios operativos activos para corregir ese error en marcha y evitar que dañe permanentemente las ventas."
        },
        lectura_p4_caracteristicas_texto: {
          pregunta: "P4 Lectura: Características del texto «Los panes de Irene» que justifican su género.",
          respuesta_estudiante: answers.lecturaP4,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Al ser un texto narrativo, presenta una secuencia temporal de eventos, tiene un inicio, nudo y desenlace, introduce personajes bien definidos (Irene, los clientes, la mamá) y describe un conflicto concreto (la pérdida de calidad y ventas del negocio)."
        },
        lectura_p5_pasos_aplicar_irene: {
          pregunta: "P5 Lectura: Pasos del cuadernillo que Irene debió aplicar con urgencia y por qué.",
          respuesta_estudiante: answers.lecturaP5,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Irene debió aplicar urgentemente los Pasos 6 y 7. El Paso 6 para reflexionar y admitir que la comida salada fue un error de su proceso que alejó clientes, y el Paso 7 para intervenir activamente la receta, supervisar directamente y no abandonar el control del negocio."
        },
        lectura_p6_explicacion_proceso: {
          pregunta: "P6 Lectura: Explicación de cómo identificaste las respuestas analizando el texto.",
          respuesta_estudiante: answers.lecturaP6,
          orientacion_docente_o_respuesta_sugerida: "Criterio de evaluación: Evaluar la metacognición del estudiante al explicar sus estrategias de comprensión de lectura (ej. relectura del texto, asociación de términos, inferencia de comportamientos)."
        },
        dificultad_autorreportada_1_al_5: {
          pregunta: "Autoevaluación de dificultad en lectura comprensiva.",
          respuesta_estudiante: answers.lecturaDificultad,
          orientacion_docente_o_respuesta_sugerida: "Criterio de evaluación: Valor subjetivo del estudiante (1-5) para medir su nivel de confianza y percepción de dificultad del tema."
        }
      },
      ciencia: {
        ciencia_p1_punto_desacuerdo: {
          pregunta: "P1 Ciencia: Punto exacto de desacuerdo entre Carlos y Ana.",
          respuesta_estudiante: answers.cienciaP1,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Carlos sostiene una visión única de causa directa lineal del CO₂ como único determinante de la temperatura. Ana plantea una visión sistémica de multicausalidad, señalando que existen otras variables físicas y naturales que explican las variaciones de temperatura global."
        },
        ciencia_p3_observacion_divergencia: {
          pregunta: "P3 Ciencia: ¿Qué sucede en la gráfica durante el período de divergencia de 1940 a 1970?",
          respuesta_estudiante: answers.cienciaP3,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Se observa que mientras la concentración de CO₂ continuó subiendo de forma constante y sostenida (de 311 a 325 ppm), la temperatura global no subió, sino que experimentó un leve descenso o estabilización (fluctuando de 0.1 °C a 0.0 °C)."
        },
        ciencia_p8_explicacion_no_unico_factor: {
          pregunta: "P8 Ciencia: ¿Por qué la divergencia prueba que el CO₂ no es la única variable que influye en la temperatura?",
          respuesta_estudiante: answers.cienciaP8,
          orientacion_docente_o_respuesta_sugerida: "Respuesta sugerida: Si el CO₂ fuera la única variable, la temperatura habría seguido subiendo linealmente sin interrupción. Al enfriarse o estabilizarse la Tierra en ese lapso de 1940-1970 con el CO₂ subiendo, se evidencia la presencia de otros factores como las emisiones de aerosoles industriales (efecto albedo) o variaciones de ciclos solares."
        },
        ciencia_p9_fuente_ayuda: {
          pregunta: "P9 Ciencia: Fuentes o personas que te ayudaron a comprender este dilema científico.",
          respuesta_estudiante: answers.cienciaP9,
          orientacion_docente_o_respuesta_sugerida: "Criterio de evaluación: Evaluar el autoaprendizaje y la identificación de redes de apoyo del estudiante (uso del gráfico, consulta al profesor Gustavo Pérez, debate grupal)."
        },
        dificultad_autorreportada_1_al_5: {
          pregunta: "Autoevaluación de dificultad en ciencias naturales.",
          respuesta_estudiante: answers.cienciaDificultad,
          orientacion_docente_o_respuesta_sugerida: "Criterio de evaluación: Valor subjetivo del estudiante (1-5) para medir su nivel de confianza y percepción de dificultad del tema."
        }
      },
      socioemocional_dilemas: {
        dilema1_ia_becas: {
          pregunta: "Dilema 1: Algoritmos e IA en la asignación de becas de estudio.",
          porcentaje_acuerdo_estudiante: answers.socio_dilema1_val,
          argumentos_estudiante: answers.socio_dilema1_arg,
          orientacion_docente_o_criterio_evaluacion: "Criterio de evaluación: Se busca evaluar si el estudiante analiza con juicio crítico el sesgo algorítmico, comprendiendo que un algoritmo alimentado con datos históricos puede perpetuar injusticias sociales y discriminación hacia sectores vulnerables."
        },
        dilema2_manglares_hotel: {
          pregunta: "Dilema 2: Construcción de hotel turístico versus conservación del manglar.",
          porcentaje_acuerdo_estudiante: answers.socio_dilema2_val,
          argumentos_estudiante: answers.socio_dilema2_arg,
          orientacion_docente_o_criterio_evaluacion: "Criterio de evaluación: Evaluar la capacidad del estudiante para sopesar la urgencia económica local (empleo y turismo a corto plazo) frente al impacto ecológico irreversible (deforestación, pérdida de biodiversidad y vulnerabilidad ante tormentas a largo plazo)."
        },
        dilema3_privacidad_redes: {
          pregunta: "Dilema 3: Acceso del gobierno a mensajes de redes sociales por seguridad nacional.",
          porcentaje_acuerdo_estudiante: answers.socio_dilema3_val,
          argumentos_estudiante: answers.socio_dilema3_arg,
          orientacion_docente_o_criterio_evaluacion: "Criterio de evaluación: Evaluar la madurez de los argumentos sobre la tensión ética fundamental entre el derecho individual a la privacidad digital y el deber del Estado de garantizar la seguridad colectiva."
        }
      },
      analisis_y_argumentacion_socializacion: {
        notas_analisis_critico: {
          pregunta: "Notas y conclusiones de tu análisis del cuadernillo (Individual o Colaborativo).",
          respuesta_estudiante: answers.colaborativo_notas,
          orientacion_docente_o_criterio_evaluacion: "Criterio de evaluación: Evaluar la profundidad de las anotaciones de las dudas resueltas y el análisis de la toma de decisiones basada en datos (ej. comprender por qué la tarifa de $5.50 era mejor para Ernesto)."
        },
        notas_argumentacion_socializacion: {
          pregunta: "Argumentos e ideas clave preparados para la socialización plenaria.",
          respuesta_estudiante: answers.socializacion_notas,
          orientacion_docente_o_criterio_evaluacion: "Criterio de evaluación: Analizar si el estudiante sistematiza sus argumentos de manera lógica, utilizando evidencia para defender su punto de vista ante la clase y mostrando disposición a escuchar otras perspectivas."
        }
      },
      diario_reflexivo: {
        dificultad_inicial: {
          pregunta: "¿Qué tema te pareció más difícil al inicio de la jornada?",
          respuesta_estudiante: answers.diario_dificultadInicio,
          orientacion_docente_o_criterio_evaluacion: "Criterio de evaluación: Evaluar la capacidad de autoconciencia y honestidad intelectual del estudiante al identificar sus propios puntos débiles."
        },
        dificultad_razon: {
          pregunta: "¿Por qué crees que representó una mayor dificultad?",
          respuesta_estudiante: answers.diario_dificultadRazon,
          orientacion_docente_o_criterio_evaluacion: "Criterio de evaluación: Analizar si el estudiante reflexiona sobre su propio proceso de aprendizaje (metacognición) identificando bloqueos teóricos o procedimentales."
        },
        plan_mejora_cambio: {
          pregunta: "¿Qué cambiarías de tu proceso de estudio la próxima vez?",
          respuesta_estudiante: answers.diario_cambioProceso,
          orientacion_docente_o_criterio_evaluacion: "Criterio de evaluación: Evaluar la formulación de compromisos de mejora realistas y proactivos (ej. dedicar más tiempo a la lectura, hacer diagramas de datos, consultar dudas)."
        },
        frase_resumen: {
          pregunta: "Escribe una frase que resuma lo que aprendiste hoy sobre cuestionar fuentes y usar datos.",
          respuesta_estudiante: answers.diario_fraseResumen,
          orientacion_docente_o_criterio_evaluacion: "Criterio de evaluación: Evaluar la capacidad de síntesis, asimilación del valor de la evidencia científica y la creatividad del estudiante."
        },
        clima_mental_final: {
          pregunta: "Selección de clima mental al finalizar la jornada.",
          respuesta_estudiante: answers.diario_climaMental,
          orientacion_docente_o_criterio_evaluacion: "Criterio de evaluación: Valor descriptivo emocional para registrar el estado afectivo y nivel de satisfacción del estudiante tras concluir la evaluación."
        }
      }
    }
  };

  const handleDownloadJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(reportJson, null, 2));
    const downloadAnchorElement = document.createElement('a');
    downloadAnchorElement.setAttribute("href", dataStr);
    downloadAnchorElement.setAttribute("download", `Respuestas_Jornada4_${studentName.trim().replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchorElement);
    downloadAnchorElement.click();
    downloadAnchorElement.remove();
    setDownloaded(true);
  };

  return (
    <div id="final-step" className="max-w-2xl mx-auto space-y-8 py-4">
      <div className="border-b border-white/20 pb-4 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-white/40 text-indigo-955 rounded-full mb-3 border border-white/40 shadow-sm">
          <Award className="h-10 w-10 text-white animate-bounce" />
        </div>
        <h2 className="text-3xl font-extrabold text-white drop-shadow-sm">¡Felicitaciones, {studentName}!</h2>
        <p className="text-white/80 text-sm mt-1 font-medium">
          Has completado todas las actividades evaluativas de la Jornada 4 "Aprendamos a Estudiar".
        </p>
      </div>

      {/* Habit of the month card */}
      <div className="bg-gradient-to-r from-blue-500/25 to-indigo-500/25 border border-blue-200/40 rounded-2xl p-6 shadow-lg space-y-3">
        <h3 className="font-bold text-white text-base flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-400 fill-amber-300" />
          <span>Hábito de Estudio del Mes: Cuestionar la Fuente</span>
        </h3>
        <p className="text-sm text-white/90 leading-relaxed font-medium">
          Recuerda: ¡Cada vez que encuentres un dato curioso, una receta de panes o una noticia en TikTok, Instagram o cualquier red social, debes buscar una segunda fuente o un dato científico que lo respalde antes de compartirlo o darlo por hecho!
        </p>
      </div>

      {/* Main Download Block */}
      <div className="bg-white/30 backdrop-blur-2xl border border-white/40 rounded-2xl p-6 shadow-lg space-y-6 text-slate-900">
        <div>
          <h3 className="text-lg font-bold text-slate-950 flex items-center gap-2">
            <FileJson className="h-5 w-5 text-indigo-700 animate-pulse" />
            <span>Generar Archivo de Respuestas (JSON)</span>
          </h3>
          <p className="text-sm text-slate-850 mt-1 font-medium leading-relaxed">
            Hemos recopilado todas tus respuestas de la jornada de hoy. Este archivo de respaldo incluye la <strong>calificación automática</strong> de tus preguntas de opción múltiple y los argumentos de tus preguntas abiertas para que tu docente Gustado Pérez pueda revisarlos fácilmente en su iPad.
          </p>
        </div>

        <div className="space-y-4">
          {!downloaded ? (
            <button
              id="btn-download-json"
              onClick={handleDownloadJson}
              className="w-full py-3 px-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg cursor-pointer hover:shadow-indigo-500/30"
            >
              <Download className="h-5 w-5" />
              <span>Generar y Descargar mi Archivo de Respuestas</span>
            </button>
          ) : (
            <div id="download-success-card" className="p-6 bg-emerald-500/25 border border-emerald-200/40 text-emerald-950 rounded-2xl space-y-4 animate-fade-in font-medium">
              <div className="flex items-center gap-2 text-lg font-bold text-emerald-955">
                <CheckCircle className="h-6 w-6 text-emerald-800" />
                <span>¡Respuestas Generadas y Guardadas!</span>
              </div>
              
              <p className="text-sm text-emerald-900 leading-relaxed font-semibold">
                Hola, <strong>{studentName}</strong>. Tu archivo <code>Respuestas_Jornada4_{studentName.trim().replace(/\s+/g, '_')}.json</code> ha sido descargado en tu dispositivo.
              </p>

              <div className="p-3 bg-white/60 border border-emerald-200/40 rounded-xl text-xs space-y-2 text-emerald-950 font-semibold">
                <p><strong>Instrucciones para la entrega:</strong></p>
                <ol className="list-decimal pl-4 space-y-1">
                  <li>Verifica que el archivo se encuentre en tu carpeta de descargas.</li>
                  <li>Envíaselo a tu docente Gustavo Pérez por el medio que te indique (correo, WhatsApp, Aula Virtual, o memoria USB).</li>
                  <li>Tu docente abrirá este archivo en su iPad para ver tus respuestas completas y calificar tus argumentos.</li>
                </ol>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  id="btn-reset-app"
                  onClick={onReset}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Registrar nuevo estudiante
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center pt-4 border-t border-white/20">
        <button
          id="btn-final-prev"
          onClick={onPrev}
          className="px-5 py-2.5 bg-white/60 hover:bg-white/80 border border-white/40 text-slate-800 text-sm font-bold rounded-xl transition-all cursor-pointer shadow-sm"
        >
          Atrás
        </button>

        <button
          id="btn-final-reset"
          onClick={onReset}
          className="px-5 py-2 bg-white/20 text-white hover:text-white/80 border border-white/30 text-sm font-bold rounded-xl transition-all cursor-pointer shadow-sm"
        >
          Reiniciar Todo
        </button>
      </div>
    </div>
  );
}
