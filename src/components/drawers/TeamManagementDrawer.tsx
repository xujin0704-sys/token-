import { ShieldCheck, Key, Copy, Eye, BadgeCheck, Clock, CheckCircle2 } from 'lucide-react';

interface TeamManagementDrawerProps {
  onClose: () => void;
}

export function TeamManagementDrawer({ onClose }: TeamManagementDrawerProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 p-8 space-y-10">
        {/* 2FA Toggle */}
        <section>
          <div className="p-5 bg-surface-container-low border border-outline-variant/10 rounded-xl flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary-container flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-on-secondary-container" />
              </div>
              <div>
                <h3 className="font-bold text-on-surface">成员身份验证</h3>
                <p className="text-xs text-on-surface-variant mt-0.5">强制执行双因素验证（2FA）访问令牌</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </section>

        {/* API Keys */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
              <Key className="w-4 h-4" />
              团队 API 密钥资产
            </h3>
            <button className="text-xs font-bold text-on-primary-fixed-variant hover:underline">管理全部</button>
          </div>
          
          <div className="space-y-3">
            <div className="group p-4 bg-surface-container-low border border-outline-variant/10 rounded-xl flex items-center justify-between hover:bg-surface-variant/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="font-mono text-sm font-bold text-on-surface bg-surface-container-lowest px-3 py-1.5 rounded-lg border border-outline-variant/20 shadow-sm">
                  sk-vault-92...ax8
                </div>
                <span className="text-[10px] px-2 py-0.5 bg-secondary-container text-on-secondary-container rounded-full font-bold tracking-wider">PRODUCTION</span>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 hover:bg-surface-container-lowest rounded-md text-on-surface-variant transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
                <button className="p-1.5 hover:bg-surface-container-lowest rounded-md text-on-surface-variant transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="group p-4 bg-surface-container-low border border-outline-variant/10 rounded-xl flex items-center justify-between hover:bg-surface-variant/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="font-mono text-sm font-bold text-on-surface bg-surface-container-lowest px-3 py-1.5 rounded-lg border border-outline-variant/20 shadow-sm opacity-60">
                  sk-vault-11...df4
                </div>
                <span className="text-[10px] px-2 py-0.5 bg-surface-dim text-on-surface-variant rounded-full font-bold tracking-wider">STAGING</span>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 hover:bg-surface-container-lowest rounded-md text-on-surface-variant transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
                <button className="p-1.5 hover:bg-surface-container-lowest rounded-md text-on-surface-variant transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Identity Mapping */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
              <BadgeCheck className="w-4 h-4" />
              成员身份映射
            </h3>
          </div>
          
          <div className="border border-outline-variant/20 rounded-xl overflow-hidden bg-surface-container-lowest shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-surface-container-low">
                <tr>
                  <th className="px-4 py-3 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">成员姓名</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">员工 ID / UID</th>
                  <th className="px-4 py-3 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider text-right">当前状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                <tr className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs font-bold">张</div>
                      <span className="text-sm font-bold text-on-surface">张伟</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-mono text-on-surface-variant">UID-882910</td>
                  <td className="px-4 py-3 text-right">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed/30 text-secondary text-[10px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      已授权
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center text-xs font-bold">李</div>
                      <span className="text-sm font-bold text-on-surface">李芳</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-mono text-on-surface-variant">UID-110293</td>
                  <td className="px-4 py-3 text-right">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-[10px] font-bold">
                      <Clock className="w-3 h-3" />
                      审核中
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-variant text-on-surface flex items-center justify-center text-xs font-bold">王</div>
                      <span className="text-sm font-bold text-on-surface">王志强</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-mono text-on-surface-variant">UID-449012</td>
                  <td className="px-4 py-3 text-right">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed/30 text-secondary text-[10px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      已授权
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className="p-8 bg-surface-container-lowest border-t border-outline-variant/10 shrink-0">
        <button 
          onClick={onClose}
          className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all shadow-lg shadow-primary/10 bg-gradient-to-br from-primary to-primary-container"
        >
          <span>完成配置并关闭</span>
          <CheckCircle2 className="w-5 h-5" />
        </button>
        <p className="text-[10px] text-center mt-4 text-on-surface-variant font-medium tracking-widest uppercase">
          变更将立即同步至全球节点
        </p>
      </div>
    </div>
  );
}
