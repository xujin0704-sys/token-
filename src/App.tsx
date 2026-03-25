import { useState } from 'react';
import { TopNav } from './components/TopNav';
import { Dashboard } from './components/Dashboard';
import { Drawer } from './components/Drawer';
import { TeamManagementDrawer } from './components/drawers/TeamManagementDrawer';
import { ModelDictionaryDrawer } from './components/drawers/ModelDictionaryDrawer';
import { TokenEntryDrawer } from './components/drawers/TokenEntryDrawer';

type DrawerType = 'team' | 'models' | 'add' | null;

export default function App() {
  const [activeDrawer, setActiveDrawer] = useState<DrawerType>(null);

  const closeDrawer = () => setActiveDrawer(null);

  return (
    <div className="flex h-screen w-full bg-background text-on-surface font-body overflow-hidden selection:bg-secondary-container selection:text-on-secondary-container">
      <main className="flex-1 flex flex-col min-w-0 relative">
        <TopNav onOpenDrawer={setActiveDrawer} />
        <div className="flex-1 overflow-y-auto">
          <Dashboard />
        </div>
      </main>

      {/* Drawers */}
      <Drawer
        isOpen={activeDrawer === 'team'}
        onClose={closeDrawer}
        title="团队管理面板"
        subtitle="配置团队访问权限与安全令牌分发"
        width="md"
      >
        <TeamManagementDrawer onClose={closeDrawer} />
      </Drawer>

      <Drawer
        isOpen={activeDrawer === 'models'}
        onClose={closeDrawer}
        title="模型字典"
        subtitle="管理并对比平台集成的模型能力"
        width="md"
      >
        <ModelDictionaryDrawer onClose={closeDrawer} />
      </Drawer>

      <Drawer
        isOpen={activeDrawer === 'add'}
        onClose={closeDrawer}
        title="Token 录入"
        subtitle="新增加密密钥与资产配置"
        width="lg"
      >
        <TokenEntryDrawer onClose={closeDrawer} />
      </Drawer>
    </div>
  );
}
