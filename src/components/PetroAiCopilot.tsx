import React, { useState } from 'react';
import { Sparkles, Send, RefreshCw, Bot, User, ShieldCheck, Zap, X } from 'lucide-react';

interface PetroAiCopilotProps {
  onClose?: () => void;
}

export const PetroAiCopilot: React.FC<PetroAiCopilotProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    {
      role: 'assistant',
      content: `Hola! Soy **PumpBot IA**, el Copiloto de Inteligencia para Telemedición de Tanques (ATG) y Control de Surtidores de PUMP.TEC.

¿En qué puedo ayudarte hoy?
- 🔍 **Auditar estado de tanques** (nivel de agua, mermas, temperatura)
- ⚙️ **Diagnosticar problemas de surtidores** (Gilbarco, Wayne, Tokheim)
- 📋 **Revisar cumplimiento de Secretaría de Energía** (Res. 1102 / 404)
- 💡 **Recomendar equipamiento PUMP.TEC** para Estaciones de Servicio, Agro o Flotas`
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim() || isLoading) return;

    const userMsg = { role: 'user' as const, content: query };
    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content }))
        })
      });

      const data = await response.json();
      if (data.reply) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
      } else if (data.error) {
        setMessages(prev => [
          ...prev,
          {
            role: 'assistant',
            content: `⚠️ Nota: ${data.error}. ${data.reply || 'Sin embargo, PUMP.TEC cuenta con consolas ATG-5000 y controladores PUMP.TEC Box-X listos para integrar.'}`
          }
        ]);
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: 'No se pudo conectar con el servidor de auditoría IA. Verifique que el servicio esté activo.'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const presetQuestions = [
    '¿Cómo detectar infiltración de agua en tanques de Diesel?',
    '¿Qué ventaja tiene PUMP.TEC Box-X frente a un controlador tradicional?',
    '¿Cómo funciona el sistema Identifleet RFID en el pico de surtidor?',
    '¿Qué exige la Resolución 1102 de la Secretaría de Energía?'
  ];

  return (
    <div className="aero-glass rounded-2xl border border-purple-500/40 p-6 space-y-4 shadow-xl relative overflow-hidden backdrop-blur-2xl">
      
      {/* Top Banner */}
      <div className="flex justify-between items-center pb-3 border-b border-white/15">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-sm border border-purple-400/50">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white flex items-center gap-2 font-mono">
              PumpBot IA - Copiloto PUMP.TEC
            </h3>
            <p className="text-[10px] text-purple-300 font-bold font-mono">
              IA Entrenada en Estándares Desitec & Pump Control
            </p>
          </div>
        </div>

        {onClose && (
          <button onClick={onClose} className="p-1.5 bg-slate-800/80 hover:bg-slate-700 text-white font-bold rounded-lg border border-white/20 shadow-sm cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Preset Questions Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-[11px]">
        {presetQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            disabled={isLoading}
            className="bg-slate-900/90 hover:bg-slate-800 text-purple-200 font-bold border border-purple-400/50 px-3 py-1 rounded-full whitespace-nowrap transition-all cursor-pointer shrink-0 shadow-sm"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Messages Log */}
      <div className="space-y-3 max-h-80 overflow-y-auto pr-1 bg-slate-950/80 p-4 rounded-xl border border-white/15 text-xs shadow-inner">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {m.role === 'assistant' && (
              <div className="w-6 h-6 rounded-lg bg-purple-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm border border-purple-400/40">
                <Bot className="w-3.5 h-3.5" />
              </div>
            )}

            <div
              className={`p-3 rounded-xl max-w-[85%] whitespace-pre-wrap leading-relaxed shadow-sm ${
                m.role === 'user'
                  ? 'bg-emerald-500 text-slate-950 font-black rounded-tr-none font-sans'
                  : 'bg-slate-900/90 border border-white/15 text-slate-100 rounded-tl-none font-sans font-semibold'
              }`}
            >
              {m.content}
            </div>

            {m.role === 'user' && (
              <div className="w-6 h-6 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0 mt-0.5 shadow-sm font-black">
                <User className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-purple-300 text-xs font-mono font-bold">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-purple-400" />
            <span>PumpBot IA analizando telemetría...</span>
          </div>
        )}
      </div>

      {/* Input Field */}
      <div className="flex gap-2">
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Escriba su consulta técnica o diagnóstico de estación..."
          disabled={isLoading}
          className="flex-1 bg-slate-950/90 border border-white/20 rounded-xl px-4 py-2.5 text-xs font-bold text-white placeholder-slate-400 focus:border-purple-400 focus:outline-none shadow-sm"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={isLoading || !inputQuery.trim()}
          className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white px-4 py-2.5 rounded-xl text-xs font-black transition-all shadow-md flex items-center gap-1.5 cursor-pointer border border-purple-400/40"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Consultar</span>
        </button>
      </div>

    </div>
  );
};
