import React from 'react';
import { 
  AlertTriangle, Clock, CheckCircle, AlertOctagon, 
  HelpCircle, User, Briefcase, FileWarning 
} from 'lucide-react';

// 这里是修正后的组件名，必须叫 App
const App = () => {
  const currentDate = "2026-02-11";

  const riskData = {
    critical: [
      { id: 'PROLOGUE', name: '序章动画', tier: 'P0', missing: '整段动画', load: '待评估', status: '缺失', note: '静态先入版' },
      { id: '1011', name: '男一 艾德里安', tier: 'P0', missing: 'Q版spine', load: '2.5 人天', status: '未发外包', note: '高风险' },
      { id: '1015', name: '小混混 A', tier: 'P2', missing: '拆分+动画', load: '2.5 人天', status: '等待拆分', note: '拆分管线阻塞' },
      { id: '1016', name: '小混混 B', tier: 'P2', missing: '拆分+动画', load: '2.5 人天', status: '等待拆分', note: '拆分管线阻塞' },
    ],
    warning: [
      { id: '1003', name: '渣男 卢卡斯', tier: 'P0', missing: 'Q版spine', load: '3.0 人天', status: '刚发外包', note: '外包年前管线未必能返回' },
      { id: '1009', name: '管理员 迦文', tier: 'P0', missing: 'Q版spine', load: '2.0 人天', status: '刚发外包', note: '外包年前管线未必能返回' },
    ],
    safe: [
      { id: '1002', name: '女主 艾琳', tier: 'P0', missing: 'Q版spine', load: '1.0 人天', status: '内部制作中', note: '内部可控' },
      { id: '1008', name: '豹猫 小杰特', tier: 'P1', missing: 'Q版spine', load: '2.5 人天', status: '基础已入版', note: '第一章够用' },
      { id: '1005', name: '管家 史密斯', tier: 'P0', missing: 'Q版spine', load: '2.0 人天', status: '外包返修中', note: '有保底版本' },
      { id: '1006', name: '律师 朱利安', tier: 'P0', missing: 'Q版spine', load: '2.0 人天', status: '外包返修中', note: '基础已入版' },
    ]
  };

  const RiskSection = ({ title, icon: Icon, color, bg, border, data }) => (
    <div className={`mb-6 rounded-xl border ${border} overflow-hidden shadow-sm`}>
      <div className={`px-4 py-3 ${bg} border-b ${border} flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <Icon className={color} size={20} />
          <h3 className={`font-bold ${color}`}>{title}</h3>
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded bg-white ${color} border border-current opacity-80`}>
          {data.length} 项
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-white text-slate-500 border-b border-slate-100">
            <tr>
              <th className="px-4 py-2 w-16">等级</th>
              <th className="px-4 py-2 w-48">ID / 角色</th>
              <th className="px-4 py-2 w-32">缺失内容</th>
              <th className="px-4 py-2 w-24">工时</th>
              <th className="px-4 py-2 w-32">当前状态</th>
              <th className="px-4 py-2">风险说明</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 bg-white">
            {data.map((item, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-4 py-3 text-[10px] font-bold">
                  <span className={`px-1.5 py-0.5 rounded ${item.tier === 'P0' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                    {item.tier}
                  </span>
                </td>
                <td className="px-4 py-3 font-medium text-slate-800 italic">{item.id === 'PROLOGUE' ? '序章动画' : `${item.id} ${item.name}`}</td>
                <td className="px-4 py-3 text-slate-600 text-xs">{item.missing}</td>
                <td className="px-4 py-3 font-mono text-slate-500 text-xs">{item.load}</td>
                <td className="px-4 py-3">
                  <span className={`font-bold text-[10px] ${item.status === '缺失' ? 'text-red-600' : 'text-emerald-600'}`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-500 text-xs">{item.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto bg-slate-50 min-h-screen font-sans">
      <div className="mb-8 border-b border-slate-200 pb-4">
        <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2 uppercase italic tracking-tighter">
          <FileWarning className="text-indigo-600" />
          年前版本交付 · 风险看板
        </h1>
        <p className="text-slate-500 text-xs mt-1 font-bold">更新日期：{currentDate}</p>
      </div>

      <RiskSection title="高风险阻碍项 (Critical Blockers)" icon={AlertOctagon} color="text-red-600" bg="bg-red-50" border="border-red-200" data={riskData.critical} />
      <RiskSection title="中风险 / 外包不可控 (Warning)" icon={HelpCircle} color="text-amber-600" bg="bg-amber-50" border="border-amber-200" data={riskData.warning} />
      <RiskSection title="低风险 / 内部已消化 (On Track)" icon={CheckCircle} color="text-emerald-600" bg="bg-emerald-50" border="border-emerald-200" data={riskData.safe} />
    </div>
  );
};

export default App;