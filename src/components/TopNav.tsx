import { Search, Bell, Users, BookOpen, PlusCircle } from 'lucide-react';

interface TopNavProps {
  onOpenDrawer: (drawer: 'team' | 'models' | 'add') => void;
}

export function TopNav({ onOpenDrawer }: TopNavProps) {
  return (
    <header className="sticky top-0 z-10 flex justify-between items-center w-full px-8 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_12px_32px_-4px_rgba(11,28,48,0.08)] shrink-0 border-b border-surface-container-low">
      <div className="flex items-center gap-8">
        <span className="text-lg font-extrabold text-on-background font-headline tracking-tight">
          The Digital Vault
        </span>
        <nav className="hidden lg:flex gap-6">
          <span className="text-on-surface font-bold text-sm border-b-2 border-primary pb-1 cursor-pointer">
            仪表盘
          </span>
          <span className="text-on-surface-variant font-medium text-sm hover:text-on-surface transition-colors cursor-pointer">
            分析
          </span>
          <span className="text-on-surface-variant font-medium text-sm hover:text-on-surface transition-colors cursor-pointer">
            审计日志
          </span>
        </nav>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="relative hidden md:block w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
          <input 
            type="text" 
            placeholder="搜索资源或 Token..." 
            className="w-full bg-surface-container-low border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary-fixed transition-all outline-none"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => onOpenDrawer('team')}
            className="px-4 py-2 bg-surface-container-lowest hover:bg-surface-container-high text-on-surface font-bold text-sm rounded-lg flex items-center gap-2 transition-all active:scale-95 border border-outline-variant/20 shadow-sm"
          >
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">团队管理</span>
          </button>
          <button 
            onClick={() => onOpenDrawer('models')}
            className="px-4 py-2 bg-surface-container-lowest hover:bg-surface-container-high text-on-surface font-bold text-sm rounded-lg flex items-center gap-2 transition-all active:scale-95 border border-outline-variant/20 shadow-sm"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">模型字典</span>
          </button>
          <button 
            onClick={() => onOpenDrawer('add')}
            className="px-4 py-2 bg-primary text-on-primary font-bold text-sm rounded-lg flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-primary/20 bg-gradient-to-br from-primary to-primary-container"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Token 录入</span>
          </button>
        </div>

        <div className="h-6 w-[1px] bg-outline-variant/30 hidden sm:block"></div>
        
        <div className="flex items-center gap-4 text-on-surface-variant">
          <div className="relative cursor-pointer hover:text-primary transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full border border-surface"></span>
          </div>
          <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container-highest border border-outline-variant/30 cursor-pointer">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhoWe95b-V7jAMMni91EdO4oB0N9pkuoPFIu3vNg4zRkVKWwFYlmZoKK34InAH925gOB2Fr8zw34Bk23BbpAQRgTpv98s3_vv6vJuV2BmtGn7T6wNVcwZvilNUvvtvukJe-khQrd2chvkWFFKRoGMkae1p3K7WHUE6GHvWi141-kFVgR5Q2_9jaqetvjplhCHVZRQi5VWCwPFc3woszAnOQwRzBmetU1lKrk_YVHj5UJctVZgJJI_O2zUDHDsEdy1WmpHjhoAkGjxW" 
              alt="User profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
