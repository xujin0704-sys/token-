import { Brain, Sparkles, Globe, Eye, Users, Save } from 'lucide-react';

interface TokenEntryDrawerProps {
  onClose: () => void;
}

export function TokenEntryDrawer({ onClose }: TokenEntryDrawerProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        {/* Provider Selection */}
        <section className="space-y-3">
          <label className="block text-xs font-bold tracking-widest uppercase text-on-surface-variant">服务商 (PROVIDER)</label>
          <div className="grid grid-cols-3 gap-3">
            <button className="flex flex-col items-center justify-center p-4 border-2 border-primary-fixed rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-all">
              <div className="w-10 h-10 mb-2 flex items-center justify-center rounded-full bg-surface-container-lowest shadow-sm">
                <Brain className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xs font-bold text-on-surface">OpenAI</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 border border-outline-variant/20 rounded-lg hover:bg-surface-container-low transition-all">
              <div className="w-10 h-10 mb-2 flex items-center justify-center rounded-full bg-surface-container-lowest shadow-sm">
                <Sparkles className="w-5 h-5 text-primary-fixed-dim" />
              </div>
              <span className="text-xs font-bold text-on-surface">Anthropic</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 border border-outline-variant/20 rounded-lg hover:bg-surface-container-low transition-all">
              <div className="w-10 h-10 mb-2 flex items-center justify-center rounded-full bg-surface-container-lowest shadow-sm">
                <Globe className="w-5 h-5 text-secondary" />
              </div>
              <span className="text-xs font-bold text-on-surface">Google</span>
            </button>
          </div>
        </section>

        {/* API KEY Input */}
        <section className="space-y-3">
          <label htmlFor="api-key" className="block text-xs font-bold tracking-widest uppercase text-on-surface-variant">API KEY</label>
          <div className="relative">
            <input 
              id="api-key" 
              type="password" 
              placeholder="sk-........................" 
              className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3.5 pr-12 text-sm font-mono focus:ring-2 focus:ring-primary-fixed focus:bg-surface-container-lowest transition-all outline-none"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors">
              <Eye className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* Date and Quota */}
        <section className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <label className="block text-xs font-bold tracking-widest uppercase text-on-surface-variant">过期日期</label>
            <input 
              type="date" 
              className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3.5 text-sm focus:ring-2 focus:ring-primary-fixed focus:bg-surface-container-lowest outline-none transition-all"
            />
          </div>
          <div className="space-y-3">
            <label className="block text-xs font-bold tracking-widest uppercase text-on-surface-variant">初始限额 ($)</label>
            <input 
              type="number" 
              placeholder="50.00" 
              className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3.5 text-sm focus:ring-2 focus:ring-primary-fixed focus:bg-surface-container-lowest outline-none transition-all"
            />
          </div>
        </section>

        {/* Quota Limits */}
        <section className="space-y-4">
          <label className="block text-xs font-bold tracking-widest uppercase text-on-surface-variant">配额限制 (QUOTA LIMITS)</label>
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <label className="block text-[10px] font-bold text-on-surface-variant">近5小时配额 (Tokens)</label>
              <input 
                type="number" 
                placeholder="例如: 100000" 
                className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary-fixed focus:bg-surface-container-lowest transition-all outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-on-surface-variant">近一周配额 (Tokens)</label>
                <input 
                  type="number" 
                  placeholder="不限" 
                  className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary-fixed focus:bg-surface-container-lowest transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] font-bold text-on-surface-variant">近一月配额 (Tokens)</label>
                <input 
                  type="number" 
                  placeholder="不限" 
                  className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-primary-fixed focus:bg-surface-container-lowest transition-all outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Supported Models Multi-select */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold tracking-widest uppercase text-on-surface-variant">支持模型 (SUPPORTED MODELS)</label>
            <span className="text-[10px] text-primary-fixed-dim bg-primary-container px-2 py-0.5 rounded-full font-bold">128K CONTEXT</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['GPT-4o', 'Claude 3.5 Sonnet', 'Gemini 1.5 Pro', 'GPT-4 Turbo', 'Mistral Large 2'].map((model, idx) => (
              <label key={model} className="cursor-pointer group">
                <input type="checkbox" defaultChecked={idx < 2} className="hidden peer" />
                <span className="inline-block px-3 py-1.5 rounded-full text-xs font-bold border border-outline-variant/50 peer-checked:border-primary peer-checked:bg-primary peer-checked:text-on-primary transition-all text-on-surface">
                  {model}
                </span>
              </label>
            ))}
          </div>
        </section>

        {/* Team Switch */}
        <section className="bg-surface-container-low rounded-xl p-5 border border-primary-fixed/30 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-on-primary-fixed-variant" />
              <span className="text-sm font-bold text-on-surface">转为团队资产</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            开启后，所有团队成员均可调用此 Token。系统将自动按成员分配额度进行审计。
          </p>
        </section>
      </div>

      {/* Footer Actions */}
      <div className="p-8 border-t border-surface-container-high bg-surface-container-lowest shrink-0">
        <div className="flex gap-4">
          <button 
            onClick={onClose}
            className="flex-1 py-4 px-6 border border-outline-variant text-on-surface font-bold text-sm rounded-xl transition-all hover:bg-surface-container-low active:scale-95"
          >
            取消
          </button>
          <button className="flex-[2] py-4 px-6 bg-primary text-on-primary font-bold text-sm rounded-xl shadow-xl flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-[0.98] bg-gradient-to-br from-primary to-primary-container">
            <Save className="w-4 h-4" />
            提交资产录入
          </button>
        </div>
      </div>
    </div>
  );
}
