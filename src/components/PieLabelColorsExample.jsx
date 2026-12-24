import { LabelList, Pie, PieChart, RadialBar, RadialBarChart, ResponsiveContainer } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';
import { useComplaint } from '../hooks/useComplaint';

/*
 * In polar charts, `outside` and `end` are away from the sector, and so are the
 * `center` positions, which are at the center of the chart.
 * Every other position is on top of the sector.
 *
 * Each chart is rendered inside its own square container (max 400px, 1:1
 * aspect). ResponsiveContainer then sizes the chart to that square. The row
 * wraps, so on narrow screens the two charts stack instead of overlapping.
 */
const chartShellStyle = {
  flex: '0 1 400px', // let the two charts share the row, but never exceed 400px
  maxWidth: 400,
  aspectRatio: 1,
};

const rowStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 16,
  width: '100%',
};

const chartMargin = { top: 20, right: 20, bottom: 20, left: 20 };

// Labels: values are shorter (inside the sector/bar), names are placed outside
const insideLabelStyle = { fill: '#ffffff', fontWeight: 600, fontSize: 14 };
const outsideLabelStyle = { fill: '#374151', fontWeight: 600, fontSize: 12 };

// A chart wrapper that gives the chart a definite square area
const ChartShell = ({ children }) => (
  <div style={chartShellStyle}>
    <ResponsiveContainer width="100%" height="100%">
      {children}
    </ResponsiveContainer>
  </div>
);

export default function PieLabelColorsExample() {
  const {
    allComplaints,
    pendingComplaints,
    inProgressComplaints,
    resolvedComplaints,
    overdueComplaints,
  } = useComplaint();

  const data = [
    { name: 'Total', value: allComplaints.length, fill: 'gray' },
    { name: 'Pending', value: pendingComplaints(), fill: 'red' },
    { name: 'In Progress', value: inProgressComplaints(), fill: 'orange' },
    { name: 'Resolved', value: resolvedComplaints(), fill: 'green' },
    { name: 'Overdue', value: overdueComplaints(), fill: 'purple' },
  ];

  return (
    <div style={rowStyle}>
      {/* Pie chart */}
      <ChartShell>
        <PieChart margin={chartMargin}>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius="65%"
            isAnimationActive={false}
          >
            <LabelList style={insideLabelStyle} dataKey="value" position="inside" />
            <LabelList style={outsideLabelStyle} dataKey="name" position="outside" />
          </Pie>
          <RechartsDevtools />
        </PieChart>
      </ChartShell>

      {/* Radial bar chart */}
      <ChartShell>
        <RadialBarChart
          data={data}
          margin={chartMargin}
          innerRadius="20%"
          outerRadius="80%"
          startAngle={90}
          endAngle={-180}
        >
          <RadialBar dataKey="value" isAnimationActive={false}>
            <LabelList style={insideLabelStyle} dataKey="name" position="insideStart" />
            <LabelList style={outsideLabelStyle} dataKey="value" position="end" />
          </RadialBar>
          <RechartsDevtools />
        </RadialBarChart>
      </ChartShell>
    </div>
  );
}
