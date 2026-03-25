import { Search, Zap, Sparkles, Network, ArrowRight, Plus } from 'lucide-react';

interface ModelDictionaryDrawerProps {
  onClose: () => void;
}

export function ModelDictionaryDrawer({ onClose }: ModelDictionaryDrawerProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Search Area */}
      <div className="p-6 px-8 shrink-0">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="搜索模型名称或能力..." 
            className="w-full bg-surface-container-highest border-none rounded-xl pl-12 pr-4 py-4 text-sm font-medium focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all outline-none"
          />
        </div>
      </div>

      {/* Scrollable Model List */}
      <div className="flex-1 overflow-y-auto px-8 pb-8 space-y-5">
        {/* Model Card 1: GPT-4o */}
        <div className="group relative bg-surface-container-low hover:bg-surface-container-lowest transition-all duration-300 p-5 rounded-xl border border-transparent hover:border-outline-variant/20 hover:shadow-[0_20px_40px_-12px_rgba(11,28,48,0.12)] cursor-pointer">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center text-on-primary">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-headline font-bold text-on-surface">GPT-4o</h3>
                <div className="flex gap-2 mt-1">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary text-on-primary font-bold tracking-wider">SOTA</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-medium">OpenAI</span>
                </div>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
            核心能力：全能多模态模型，在逻辑推理、实时翻译及复杂代码生成领域处于行业顶尖水平。
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="text-[11px] font-semibold text-on-surface-variant border border-outline-variant/50 rounded px-2 py-1">Text Gen</span>
            <span className="text-[11px] font-semibold text-on-surface-variant border border-outline-variant/50 rounded px-2 py-1">Logic</span>
            <span className="text-[11px] font-semibold text-on-surface-variant border border-outline-variant/50 rounded px-2 py-1">Code</span>
          </div>
        </div>

        {/* Model Card 2: Claude 3.5 Sonnet */}
        <div className="group relative bg-surface-container-low hover:bg-surface-container-lowest transition-all duration-300 p-5 rounded-xl border border-transparent hover:border-outline-variant/20 hover:shadow-[0_20px_40px_-12px_rgba(11,28,48,0.12)] cursor-pointer">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-secondary text-on-secondary flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-headline font-bold text-on-surface">Claude 3.5 Sonnet</h3>
                <div className="flex gap-2 mt-1">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-surface-variant text-on-surface-variant font-bold tracking-wider">FEATURED</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-medium">Anthropic</span>
                </div>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
            核心能力：卓越的文学创作与超长文本理解能力，代码编写准确率极高，具备更强的人文对齐特性。
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="text-[11px] font-semibold text-on-surface-variant border border-outline-variant/50 rounded px-2 py-1">Creative</span>
            <span className="text-[11px] font-semibold text-on-surface-variant border border-outline-variant/50 rounded px-2 py-1">Long Context</span>
            <span className="text-[11px] font-semibold text-on-surface-variant border border-outline-variant/50 rounded px-2 py-1">Code</span>
          </div>
        </div>

        {/* Model Card 3: Qwen 2.5-72B */}
        <div className="group relative bg-surface-container-low hover:bg-surface-container-lowest transition-all duration-300 p-5 rounded-xl border border-transparent hover:border-outline-variant/20 hover:shadow-[0_20px_40px_-12px_rgba(11,28,48,0.12)] cursor-pointer">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest text-primary flex items-center justify-center">
                <Network className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-headline font-bold text-on-surface">Qwen 2.5-72B</h3>
                <div className="flex gap-2 mt-1">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-medium">Alibaba</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-surface-variant text-on-surface-variant font-medium">Open Source</span>
                </div>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
            核心能力：中文语境下理解能力极强，在数学竞赛、代码能力评估中表现优异，性价比极高。
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="text-[11px] font-semibold text-on-surface-variant border border-outline-variant/50 rounded px-2 py-1">Chinese NLP</span>
            <span className="text-[11px] font-semibold text-on-surface-variant border border-outline-variant/50 rounded px-2 py-1">Math</span>
            <span className="text-[11px] font-semibold text-on-surface-variant border border-outline-variant/50 rounded px-2 py-1">Logic</span>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="p-8 border-t border-outline-variant/10 bg-surface-bright shrink-0">
        <button className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary-container active:scale-[0.98] transition-all bg-gradient-to-br from-primary to-primary-container">
          <Plus className="w-5 h-5" />
          新建资源
        </button>
        <p className="text-center text-[10px] text-on-surface-variant mt-4 uppercase tracking-[0.2em] font-medium">
          Vault Security Standard Model Protocol
        </p>
      </div>
    </div>
  );
}
