import { Wallet, Activity, AlertTriangle, BarChart2, Download, Network, MoreVertical, Key, Lock } from 'lucide-react';

export function Dashboard() {
  return (
    <div className="p-8 max-w-[1600px] mx-auto space-y-8">
      {/* Metric Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/20 shadow-[0_12px_32px_-4px_rgba(11,28,48,0.04)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-primary-fixed text-on-primary-fixed-variant rounded-lg">
              <Wallet className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">团队总剩余额度</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black font-headline text-on-surface">12,482,000</span>
            <span className="text-xs text-on-surface-variant font-medium">Tokens</span>
          </div>
          <p className="text-[10px] mt-3 text-secondary font-bold flex items-center gap-1">
            <Activity className="w-3 h-3" />
            较昨日提升 4.2%
          </p>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/20 shadow-[0_12px_32px_-4px_rgba(11,28,48,0.04)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-secondary-fixed text-on-secondary-fixed-variant rounded-lg">
              <Activity className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">今日消耗速率</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black font-headline text-on-surface">842.5</span>
            <span className="text-xs text-on-surface-variant font-medium">Tokens/Min</span>
          </div>
          <p className="text-[10px] mt-3 text-error font-bold flex items-center gap-1 bg-error-container/50 w-fit px-2 py-0.5 rounded">
            <AlertTriangle className="w-3 h-3" />
            峰值时段（10:00 - 12:00）
          </p>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/20 shadow-[0_12px_32px_-4px_rgba(11,28,48,0.04)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-error-container text-on-error-container rounded-lg">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">待处理 Key</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black font-headline text-on-surface">7</span>
            <span className="text-xs text-on-surface-variant font-medium">个 即将耗尽/过期</span>
          </div>
          <p className="text-[10px] mt-3 text-on-surface-variant font-medium">需要立即补充 3 个企业级 Key</p>
        </div>
      </section>

      {/* Usage Monitoring */}
      <section className="bg-surface-container-lowest rounded-2xl p-8 shadow-[0_12px_32px_-4px_rgba(11,28,48,0.04)] border border-outline-variant/20">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="font-headline font-bold text-xl flex items-center gap-2 text-on-surface">
              <BarChart2 className="w-6 h-6 text-primary" />
              全团队总用量监控
            </h3>
            <p className="text-xs text-on-surface-variant mt-1">数据实时聚合自所有活跃 Token 资产</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-on-surface-variant font-mono">数据最后同步: 14:02:23</span>
            <button className="px-4 py-2 bg-surface-container-low text-on-surface text-xs font-bold rounded-lg hover:bg-surface-container-high transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              导出报表
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* 5h Usage */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="text-sm font-bold text-on-surface">近 5 小时全团队用量</label>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mt-1">Real-time load</p>
              </div>
              <div className="text-right">
                <span className="text-xl font-black font-headline text-primary">12.4%</span>
                <p className="text-[10px] text-on-surface-variant font-mono">1,240 / 10,000k</p>
              </div>
            </div>
            <div className="h-3 w-full bg-surface-container-low rounded-full overflow-hidden relative">
              <div className="h-full bg-primary transition-all duration-700 rounded-full" style={{ width: '12.4%' }}></div>
              <div className="absolute top-0 left-[90%] h-full w-[2px] bg-error/60 z-10" title="90% 警戒线"></div>
            </div>
            <div className="flex justify-between text-[10px] text-on-surface-variant font-bold">
              <span>0%</span>
              <span className="text-error">90% CRITICAL</span>
            </div>
          </div>

          {/* Week Usage */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="text-sm font-bold text-on-surface">近一周全团队用量</label>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mt-1">Weekly aggregated</p>
              </div>
              <div className="text-right">
                <span className="text-xl font-black font-headline text-secondary">48.2%</span>
                <p className="text-[10px] text-on-surface-variant font-mono">4.82M / 10.0M</p>
              </div>
            </div>
            <div className="h-3 w-full bg-surface-container-low rounded-full overflow-hidden relative">
              <div className="h-full bg-secondary transition-all duration-700 rounded-full" style={{ width: '48.2%' }}></div>
              <div className="absolute top-0 left-[90%] h-full w-[2px] bg-error/60 z-10"></div>
            </div>
            <div className="flex justify-between text-[10px] text-on-surface-variant font-bold">
              <span>0%</span>
              <span className="text-error/60">LIMIT</span>
            </div>
          </div>

          {/* Month Usage */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <label className="text-sm font-bold text-on-surface">近一月全团队用量</label>
                <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mt-1">Monthly quota</p>
              </div>
              <div className="text-right">
                <span className="text-xl font-black font-headline text-on-surface">31.5%</span>
                <p className="text-[10px] text-on-surface-variant font-mono">31.5M / 100M</p>
              </div>
            </div>
            <div className="h-3 w-full bg-surface-container-low rounded-full overflow-hidden relative">
              <div className="h-full bg-on-surface transition-all duration-700 rounded-full" style={{ width: '31.5%' }}></div>
              <div className="absolute top-0 left-[90%] h-full w-[2px] bg-error/60 z-10"></div>
            </div>
            <div className="flex justify-between text-[10px] text-on-surface-variant font-bold">
              <span>0%</span>
              <span className="text-error/60">LIMIT</span>
            </div>
          </div>
        </div>
      </section>

      {/* Model Matrix & Table */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Model Matrix */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-surface-container-low/50 p-6 rounded-2xl border border-outline-variant/10">
            <h3 className="font-headline font-extrabold text-lg mb-6 tracking-tight flex items-center gap-2 text-on-surface">
              <Network className="w-5 h-5 text-primary" />
              团队可用模型矩阵
            </h3>
            <div className="space-y-4">
              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/10">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">GPT-4o</h4>
                    <p className="text-[10px] text-secondary font-bold uppercase tracking-wider mt-1">深度思考 • 逻辑推理</p>
                  </div>
                  <span className="px-2 py-0.5 bg-secondary-fixed/30 text-secondary text-[10px] font-bold rounded">99.9% 可用</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-on-surface-variant font-medium">
                  <span className="flex items-center gap-1">
                    <Key className="w-3 h-3" /> 12 个活跃 Key
                  </span>
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/10">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">Claude 3.5 Sonnet</h4>
                    <p className="text-[10px] text-secondary font-bold uppercase tracking-wider mt-1">长文本理解 • 创意写作</p>
                  </div>
                  <span className="px-2 py-0.5 bg-secondary-fixed/30 text-secondary text-[10px] font-bold rounded">98.4% 可用</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-on-surface-variant font-medium">
                  <span className="flex items-center gap-1">
                    <Key className="w-3 h-3" /> 5 个活跃 Key
                  </span>
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/10">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="text-sm font-bold text-on-surface">Gemini 1.5 Pro</h4>
                    <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider mt-1">超长上下文 • 多模态</p>
                  </div>
                  <span className="px-2 py-0.5 bg-surface-container-high text-on-surface-variant text-[10px] font-bold rounded">85.2% 健康</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-on-surface-variant font-medium">
                  <span className="flex items-center gap-1">
                    <Key className="w-3 h-3" /> 2 个活跃 Key
                  </span>
                  <span className="w-2 h-2 rounded-full bg-outline-variant"></span>
                </div>
              </div>
            </div>
            <button className="w-full mt-6 py-3 border border-dashed border-outline-variant/50 text-on-surface-variant text-xs font-bold rounded-xl hover:bg-surface-container-highest transition-colors">
              查看完整模型矩阵
            </button>
          </div>
        </div>

        {/* Asset Table */}
        <div className="lg:col-span-8">
          <div className="bg-surface-container-lowest rounded-2xl shadow-[0_12px_32px_-4px_rgba(11,28,48,0.04)] border border-outline-variant/20 overflow-hidden h-full flex flex-col">
            <div className="p-6 flex justify-between items-center border-b border-surface-container-low">
              <h3 className="font-headline font-bold text-lg text-on-surface">全团队 Token 资源清单</h3>
            </div>
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left">
                <thead className="bg-surface-container-low/50">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">标识符 / 所有者</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">适配模型</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">状态</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">本月消耗</th>
                    <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low">
                  <tr className="hover:bg-surface-container-low/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center">
                          <Key className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-on-surface">Global_Enterprise_v1</p>
                          <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">Admin • sk-4f...2k89</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1">
                        <span className="px-1.5 py-0.5 bg-surface-container-high rounded text-[9px] font-bold text-on-surface-variant">GPT-4O</span>
                        <span className="px-1.5 py-0.5 bg-surface-container-high rounded text-[9px] font-bold text-on-surface-variant">+2</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed/30 text-secondary text-[10px] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span> 活跃中
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-mono font-medium text-on-surface">4.2M Tokens</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-outline hover:text-primary transition-colors p-1">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>

                  <tr className="hover:bg-surface-container-low/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-surface-container-high flex items-center justify-center">
                          <Key className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-on-surface">Dev_Sandbox_Alpha</p>
                          <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">Dev-Team • sk-2a...9x11</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1">
                        <span className="px-1.5 py-0.5 bg-surface-container-high rounded text-[9px] font-bold text-on-surface-variant">CLAUDE-3.5</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-[10px] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span> 闲置
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-mono font-medium text-on-surface">12.5K Tokens</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-outline hover:text-primary transition-colors p-1">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>

                  <tr className="hover:bg-surface-container-low/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-error-container/30 flex items-center justify-center">
                          <Lock className="w-4 h-4 text-error" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-on-surface">Legacy_Marketing</p>
                          <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">Marketing • sk-9r...4p02</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1">
                        <span className="px-1.5 py-0.5 bg-surface-container-high rounded text-[9px] font-bold text-on-surface-variant">DALLE-3</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-error text-[10px] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-error"></span> 已禁用
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-mono font-medium text-on-surface-variant">0 Tokens</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-outline hover:text-primary transition-colors p-1">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
