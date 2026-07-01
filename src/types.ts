export interface AnswersData {
  // Actividad de Inicio
  inicio_juicioInicial: string;
  inicio_juicioFinal: string;
  inicio_muestraParcial: string;
  inicio_ejemplosCotidianos: string;
  inicio_juzgarSinEvidencia: string;

  // Matemática - Ejemplo Panes con Pollo
  mate_ejemploP1: string;
  mate_ejemploP2: string;
  mate_ejemploP3: string;
  mate_ejemploDificultad: 'fácil' | 'intermedio' | 'difícil' | '';

  // Matemática - Uber
  mate_uberP1: string;
  mate_uberP2: string;
  mate_uberP3: string;
  mate_uberP4_desarrolla: string;
  mate_uberP4_responde: string;
  mate_uberP5: string;
  mate_uberReto_desarrolla: string;
  mate_uberReto_responde: string;
  mate_uberDificultad: number; // 1-5

  // Lectura
  lecturaP1: string;
  lecturaP2: string;
  lecturaP3: string; // A, B, C, D
  lecturaP4: string;
  lecturaP5: string;
  lecturaP6: string;
  lecturaDificultad: number; // 1-5

  // Ciencia
  cienciaP1: string;
  cienciaP2: string; // A, B, C
  cienciaP3: string;
  cienciaP4: string; // A, B, C, D
  cienciaP5: string; // A, B, C, D
  cienciaP6: string; // A, B, C, D
  cienciaP7: string; // A, B, C, D
  cienciaP8: string;
  cienciaP9: string;
  cienciaDificultad: number; // 1-5

  // Socioemocional (Dilemas 1, 2, 3: slider 1-100, and argument)
  socio_dilema1_val: number;
  socio_dilema1_arg: string;
  socio_dilema2_val: number;
  socio_dilema2_arg: string;
  socio_dilema3_val: number;
  socio_dilema3_arg: string;

  // Trabajo Colaborativo / Socialización
  colaborativo_notas: string;
  socializacion_notas: string;

  // Diario Reflexivo
  diario_dificultadInicio: string;
  diario_dificultadRazon: string; // "olvido", "ignoró", "no entendió", etc.
  diario_cambioProceso: string;
  diario_fraseResumen: string;
  diario_climaMental: 'nublado' | 'despejado' | '';
}

export const INITIAL_ANSWERS: AnswersData = {
  inicio_juicioInicial: '',
  inicio_juicioFinal: '',
  inicio_muestraParcial: '',
  inicio_ejemplosCotidianos: '',
  inicio_juzgarSinEvidencia: '',

  mate_ejemploP1: '',
  mate_ejemploP2: '',
  mate_ejemploP3: '',
  mate_ejemploDificultad: '',

  mate_uberP1: '',
  mate_uberP2: '',
  mate_uberP3: '',
  mate_uberP4_desarrolla: '',
  mate_uberP4_responde: '',
  mate_uberP5: '',
  mate_uberReto_desarrolla: '',
  mate_uberReto_responde: '',
  mate_uberDificultad: 3,

  lecturaP1: '',
  lecturaP2: '',
  lecturaP3: '',
  lecturaP4: '',
  lecturaP5: '',
  lecturaP6: '',
  lecturaDificultad: 3,

  cienciaP1: '',
  cienciaP2: '',
  cienciaP3: '',
  cienciaP4: '',
  cienciaP5: '',
  cienciaP6: '',
  cienciaP7: '',
  cienciaP8: '',
  cienciaP9: '',
  cienciaDificultad: 3,

  socio_dilema1_val: 50,
  socio_dilema1_arg: '',
  socio_dilema2_val: 50,
  socio_dilema2_arg: '',
  socio_dilema3_val: 50,
  socio_dilema3_arg: '',

  colaborativo_notas: '',
  socializacion_notas: '',

  diario_dificultadInicio: '',
  diario_dificultadRazon: '',
  diario_cambioProceso: '',
  diario_fraseResumen: '',
  diario_climaMental: '',
};
