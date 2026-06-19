import { useState, useEffect } from 'react';
import { Terminal, Copy, Check, Info, FileCode, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { RAZOR_TEMPLATES } from '../razorTemplates';
import { CodeTemplate } from '../types';

interface CodeExporterProps {
  initialActiveFileName?: string;
}

export default function CodeExporter({ initialActiveFileName }: CodeExporterProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<CodeTemplate>(RAZOR_TEMPLATES[0]);
  const [copied, setCopied] = useState<boolean>(false);
  const [isConsoleExpanded, setIsConsoleExpanded] = useState<boolean>(true);

  // Auto-switch template based on active page changes
  useEffect(() => {
    if (initialActiveFileName) {
      const match = RAZOR_TEMPLATES.find(t => t.fileName.toLowerCase().includes(initialActiveFileName.toLowerCase()));
      if (match) setSelectedTemplate(match);
    }
  }, [initialActiveFileName]);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedTemplate.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      id="codeExporterConsole" 
      className="bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300"
    >
      {/* Console Header Bar */}
      <div 
        className="flex justify-between items-center px-5 py-4 bg-slate-950 border-b border-slate-850 cursor-pointer select-none text-left"
        onClick={() => setIsConsoleExpanded(!isConsoleExpanded)}
      >
        <div className="flex items-center gap-3">
          <Terminal className="h-5 w-5 text-indigo-400 animate-pulse" />
          <div className="text-left">
            <h4 className="font-mono text-xs font-bold tracking-wider text-white uppercase flex items-center gap-1.5 text-left">
              ASP.NET MVC Razor & Bootstrap 5 Eksport Mexanizmi
            </h4>
            <p className="text-[10px] text-slate-400 font-sans mt-0.5 text-left">ASP.NET Controller strukturlarına tam uyğun və dərhal tətbiq oluna bilən peşəkar .cshtml şablonları hazırlayın</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-[10px] font-mono font-bold bg-indigo-500/10 border border-indigo-400/20 text-indigo-400 rounded-full px-2.5 py-0.5 hidden sm:inline">
            İnteqrasiyaya Hazır
          </span>
          {isConsoleExpanded ? <ChevronUp className="h-4.5 w-4.5 text-slate-400" /> : <ChevronDown className="h-4.5 w-4.5 text-slate-400" />}
        </div>
      </div>

      {isConsoleExpanded && (
        <div className="grid grid-cols-1 lg:grid-cols-12 text-left">
          
          {/* Left index selector */}
          <div className="lg:col-span-12 xl:col-span-3 bg-slate-950/60 p-4 border-r border-slate-850 space-y-4 text-left">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block text-left">Razor Görünüş Modelləri</span>
            
            <div className="flex flex-row xl:flex-col gap-1.5 overflow-x-auto pb-2 xl:pb-0 scrollbar-thin text-left">
              {RAZOR_TEMPLATES.map((template) => (
                <button
                  key={template.fileName}
                  onClick={() => setSelectedTemplate(template)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-left grow shrink-0 xl:grow-0 cursor-pointer transition-all ${
                    selectedTemplate.fileName === template.fileName
                      ? 'bg-indigo-600 text-white font-semibold shadow-inner'
                      : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200'
                  }`}
                >
                  <FileCode className="h-4 w-4 text-slate-500 shrink-0" />
                  <span className="font-mono text-[11px] truncate">{template.fileName}</span>
                </button>
              ))}
            </div>

            <div className="bg-slate-900/90 border border-slate-850 p-4.5 rounded-xl space-y-2 hidden xl:block text-left">
              <h6 className="font-mono text-[10px] text-indigo-300 font-bold uppercase flex items-center gap-1.5 text-left">
                <Info className="h-3.5 w-3.5" /> İnteqrasiya haqqında
              </h6>
              <p className="text-[10px] text-slate-400 leading-relaxed font-sans text-left">
                Bu <span className="font-mono text-indigo-200">.cshtml</span> fayllarını birbaşa ASP.NET Core layihənizin müvafiq qovluqlarına əlavə edə bilərsiniz. @foreach dövrləri və antiforgery tokenləri tam tənzimlənmişdir.
              </p>
            </div>
          </div>

          {/* Right code display panel */}
          <div className="lg:col-span-12 xl:col-span-9 flex flex-col min-h-[380px] bg-slate-950 text-left">
            {/* Action panel */}
            <div className="flex justify-between items-center px-4 py-3 border-b border-slate-850 bg-slate-950/40 text-left">
              <div className="flex flex-col text-left">
                <span className="font-mono text-xs font-bold text-slate-200 text-left">{selectedTemplate.fileName}</span>
                <span className="text-[10px] text-slate-500 leading-none mt-1 text-left">{selectedTemplate.description}</span>
              </div>

              <button
                onClick={handleCopy}
                className="flex items-center gap-1 bg-slate-900 hover:bg-indigo-650 text-slate-200 hover:text-white rounded-lg px-3.5 py-2 font-mono text-xs cursor-pointer transition-all hover:shadow-md border border-slate-800"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" /> Kopyalandı!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" /> Kodu Kopyala
                  </>
                )}
              </button>
            </div>

            {/* Code canvas viewport */}
            <div className="flex-1 p-4 overflow-y-auto max-h-[360px] font-mono text-[11px] leading-relaxed text-indigo-100 bg-slate-950/80 custom-scrollbar select-text selection:bg-indigo-650 selection:text-white text-left">
              <pre className="whitespace-pre overflow-x-auto text-left">
                <code className="text-left">{selectedTemplate.code}</code>
              </pre>
            </div>

            {/* Verification tick footer */}
            <div className="bg-slate-950 border-t border-slate-850 px-4 py-2.5 flex justify-between items-center text-[10px] text-slate-500 text-left">
              <span className="font-mono text-left">MVC Razor View Framework Version 8.0 &bull; Bootstrap 5.3 CDN</span>
              <span className="flex items-center gap-1.5 text-emerald-500 font-bold block text-right">
                <CheckCircle className="h-3.5 w-3.5" /> İstifadəyə Tam Uyğundur
              </span>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}
