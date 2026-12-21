import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

const COLORS = ['#E91D27', '#171717', '#680D11', '#747474', '#C81822', '#A2A2A2'];

export const PipelineBarChart = ({ data = [], title = 'Recruitment Pipeline Stages' }) => (
  <div className="card relative overflow-hidden p-6">
    <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#E91D27] via-[#C81822] to-[#171717]" />
    <h3 className="mb-4 text-base font-bold text-[#000000]">{title}</h3>
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E4" />
          <XAxis dataKey="stage" tick={{ fontSize: 12, fill: '#747474' }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#747474' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderRadius: '10px',
              border: '1px solid #E4E4E4',
              color: '#171717',
              boxShadow: '0 12px 30px -10px rgba(23, 23, 23, 0.18)'
            }}
          />
          <Bar dataKey="count" fill="#E91D27" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export const DepartmentPieChart = ({ data = [], title = 'Applications by Department' }) => {
  const chartData = data.map((d) => ({ name: d.department, value: d.applications || d.vacancies || 0 })).filter((d) => d.value > 0);
  return (
    <div className="card relative overflow-hidden p-6">
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#171717] via-[#E91D27] to-[#680D11]" />
      <h3 className="mb-4 text-base font-bold text-[#000000]">{title}</h3>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
              {chartData.map((_, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderRadius: '10px',
                border: '1px solid #E4E4E4',
                color: '#171717',
                boxShadow: '0 12px 30px -10px rgba(23, 23, 23, 0.18)'
              }}
            />
            <Legend wrapperStyle={{ color: '#747474', fontSize: '12px' }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
