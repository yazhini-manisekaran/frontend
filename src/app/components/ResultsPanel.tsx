import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { AlertCircle, CheckCircle2, TrendingDown, Grid3x3, Maximize2, Layers, Activity, BarChart2, Percent } from 'lucide-react';

interface ResultData {
  defectPattern: 'Center' | 'Local' | 'None';
  predictedYield: number;
  failureProbability: number;
  defectCount: number;
  defectSize: string;
  numberOfClusters: number;
  density: number;
  clusterSize: number;
}

interface ResultsPanelProps {
  results: ResultData;
  uploadedImage: string;
}

export function ResultsPanel({ results }: ResultsPanelProps) {
  const yieldData = [
    { name: 'Yield', value: results.predictedYield, color: '#00bfff' },
    { name: 'Failure', value: results.failureProbability, color: '#ff4444' }
  ];

  const getPatternColor = (pattern: string) => {
    switch (pattern) {
      case 'Center': return '#ff4444';
      case 'Local': return '#ffaa00';
      case 'None': return '#00ff88';
      default: return '#00bfff';
    }
  };

  const stats = [
    { label: 'Yield', value: `${results.predictedYield}%`, color: '#00bfff', icon: <TrendingDown className="w-3 h-3" />, bg: 'bg-[#00bfff]/10' },
    { label: 'Failure', value: `${results.failureProbability}%`, color: '#ff4444', icon: <AlertCircle className="w-3 h-3" />, bg: 'bg-[#ff4444]/10' },
    { label: 'Defects', value: results.defectCount, color: '#ffffff', icon: <Grid3x3 className="w-3 h-3" />, bg: 'bg-[#ffaa00]/10' },
    { label: 'Clusters', value: results.numberOfClusters, color: '#ffffff', icon: <Layers className="w-3 h-3" />, bg: 'bg-[#ffaa00]/10' },
    { label: 'Density', value: results.density, color: '#ffffff', icon: <Activity className="w-3 h-3" />, bg: 'bg-[#00ff88]/10' },
    { label: 'Cluster Size', value: results.clusterSize, color: '#ffffff', icon: <BarChart2 className="w-3 h-3" />, bg: 'bg-[#00ff88]/10' },
    { label: 'Defect Size', value: results.defectSize, color: '#ffffff', icon: <Maximize2 className="w-3 h-3" />, bg: 'bg-[#00bfff]/10' },
  ];

  return (
    <div className="flex flex-col gap-2 h-full">
      {/* Pattern Status */}
      <div
        className="p-3 rounded-lg border-2"
        style={{
          backgroundColor: `${getPatternColor(results.defectPattern)}10`,
          borderColor: getPatternColor(results.defectPattern)
        }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-400">Defect Pattern</p>
            <p className="text-2xl font-bold" style={{ color: getPatternColor(results.defectPattern) }}>
              {results.defectPattern}
            </p>
          </div>
          <div style={{ color: getPatternColor(results.defectPattern) }}>
            {results.defectPattern === 'None'
              ? <CheckCircle2 className="w-6 h-6" />
              : <AlertCircle className="w-6 h-6" />}
          </div>
        </div>
      </div>

      {/* Stats Grid — 4 cols x 2 rows */}
      <div className="grid grid-cols-4 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="bg-[#252525] rounded-lg p-2 border border-gray-800 flex flex-col gap-1">
            <div className={`w-6 h-6 rounded-md ${s.bg} flex items-center justify-center`} style={{ color: s.color }}>
              {s.icon}
            </div>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider leading-tight">{s.label}</p>
            <p className="text-sm font-bold leading-tight" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Pie Chart */}
      <div className="bg-[#252525] rounded-lg p-3 border border-gray-800 flex-1">
        <p className="text-xs uppercase tracking-wider text-gray-400 mb-1">Yield vs Failure</p>
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={yieldData}
                cx="50%"
                cy="50%"
                innerRadius={35}
                outerRadius={52}
                paddingAngle={2}
                dataKey="value"
              >
                {yieldData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #00bfff',
                  borderRadius: '8px',
                  color: '#fff',
                  fontSize: '12px'
                }}
                formatter={(value: number) => `${value.toFixed(1)}%`}
              />
              <Legend
                verticalAlign="bottom"
                height={20}
                iconType="circle"
                wrapperStyle={{ color: '#fff', fontSize: '11px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}