import React from 'react';
import { UserCheck, Award } from 'lucide-react';

interface WelcomeStepProps {
  studentName: string;
  isCustomStudent: boolean;
  onSelectStudent: (name: string, isCustom: boolean) => void;
  onNext: () => void;
}

export default function WelcomeStep({
  studentName,
  isCustomStudent,
  onSelectStudent,
  onNext
}: WelcomeStepProps) {

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onSelectStudent(val, true);
  };

  return (
    <div id="welcome-step" className="max-w-2xl mx-auto space-y-8 py-4">
      {/* MINED El Salvador inspired Header Card */}
      <div className="bg-white/30 backdrop-blur-md border border-white/45 text-white rounded-3xl p-8 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-1/4 translate-x-1/4">
          <Award className="h-64 w-64 text-white" />
        </div>
        
        <div className="space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 text-white rounded-full text-xs font-semibold uppercase tracking-wider">
            MINISTERIO DE EDUCACIÓN, CIENCIA Y TECNOLOGÍA
          </div>
          
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-md">Aprendamos a Estudiar</h1>
            <p className="text-white/90 text-lg font-light mt-1">Evaluación Formativa - Jornada 4 (Junio de 2026)</p>
          </div>
          
          <div className="pt-4 border-t border-white/35 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/90">
            <div>
              <span className="font-semibold text-white drop-shadow-xs">Centro Escolar:</span> Napoleón Ríos
            </div>
            <div>
              <span className="font-semibold text-white drop-shadow-xs">Sección:</span> 9o Grado "B"
            </div>
            <div>
              <span className="font-semibold text-white drop-shadow-xs">Docente Orientador:</span> Prof. Gustavo Pérez
            </div>
          </div>
        </div>
      </div>

      {/* Student Identification form */}
      <div className="bg-white/30 backdrop-blur-2xl border border-white/40 rounded-3xl p-8 shadow-lg space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-indigo-600" />
            <span>Identificación del Estudiante</span>
          </h2>
          <p className="text-slate-800 text-sm mt-1">
            Para iniciar tu guía paso a paso, por favor escribe tu nombre completo.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col space-y-1.5">
            <label htmlFor="custom-student-input" className="text-sm font-semibold text-slate-800">Escribe tu Nombre Completo:</label>
            <input
              type="text"
              id="custom-student-input"
              placeholder="Escribe tus nombres y apellidos aquí..."
              value={studentName}
              onChange={handleTextChange}
              className="w-full bg-white/50 border border-white/45 rounded-xl px-4 py-2.5 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-100 focus:ring-opacity-50 transition-all font-medium placeholder-slate-600"
            />
          </div>
        </div>

        {/* Footer info & CTA */}
        <div className="pt-4 border-t border-white/20 flex items-center justify-between">
          <div className="text-xs text-slate-900/80 font-medium">
            * Al finalizar podrás generar y descargar un archivo JSON con tus respuestas para entregar a tu docente.
          </div>
          
          <button
            id="btn-welcome-next"
            disabled={!studentName.trim()}
            onClick={onNext}
            className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-md ${
              studentName.trim()
                ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer hover:shadow-indigo-500/30'
                : 'bg-white/20 text-white/50 border border-white/10 cursor-not-allowed'
            }`}
          >
            Comenzar Agenda
          </button>
        </div>
      </div>
    </div>
  );
}
