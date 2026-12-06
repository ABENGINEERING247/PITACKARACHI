import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import { AI_TOOLS, AI_TOOL_CATEGORIES } from '../data/aiTools';
import { AiToolCategory } from '../types/portal';

interface AiToolsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AiToolsModal({ isOpen, onClose }: AiToolsModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<AiToolCategory>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AI_TOOLS.filter((tool) => {
      if (selectedCategory !== 'All' && tool.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.vendor.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.summary.toLowerCase().includes(q) ||
        tool.industrialUseCase.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A192F]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-tools-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl bg-[#F8FAFC] border border-slate-200 rounded-xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#0A192F] text-white px-6 py-5 flex items-start justify-between gap-4 border-b border-slate-800">
          <div>
            <p className="text-xs font-medium text-[#FBBF24]">
              PITAC Regional Centre Karachi · Curated Digital Resource Hub
            </p>
            <h2
              id="ai-tools-modal-title"
              className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-white"
            >
              All AI Tools Directory ({AI_TOOLS.length} Platforms)
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              Direct external links to leading AI models, coding environments, generative media,
              and engineering research platforms.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Tools Directory"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Toolbar */}
        <div className="px-6 py-4 bg-white border-b border-slate-200 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter AI tools by name or industrial task..."
                aria-label="Search AI tools"
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 bg-[#F8FAFC] text-sm text-[#0A192F] focus:outline-none focus:border-[#01411C]"
              />
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500">
              {filteredTools.length} tools available
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {AI_TOOL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#01411C] text-white border-[#01411C]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTools.length === 0 ? (
            <div className="col-span-full py-12 text-center text-sm text-slate-600">
              No AI tools matched &ldquo;{query}&rdquo;. Clear the search bar to see all platforms.
            </div>
          ) : (
            filteredTools.map((tool) => (
              <a
                key={tool.id}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white border border-slate-200 hover:border-[#01411C] rounded-xl p-4 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-medium text-[#01411C]">{tool.category}</span>
                    <span className="font-mono">{tool.vendor}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#0A192F] group-hover:text-[#01411C] transition-colors">
                      {tool.name}
                    </h3>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#01411C] shrink-0" />
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {tool.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">PITAC Use:</span>{' '}
                  {tool.industrialUseCase}
                </div>
              </a>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
