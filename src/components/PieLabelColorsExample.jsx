import { LabelList, Pie, PieChart, RadialBar, RadialBarChart } from 'recharts';
import { RechartsDevtools } from '@recharts/devtools';
import { useComplaint } from '../hooks/useComplaint';

/*
 * In polar charts, `outside` and `end` are away from the sector, and so are the
 * `center` positions, which are at the center of the chart.
 * Every other position is on top of the sector.
 */
export default function PieLabelColorsExample() {
    const {allComplaints} = useComplaint();
    const data = [
    { name: 'Total', value: allComplaints.length, fill: 'gray' },
    { name: 'Pending', value: 7, fill: 'red' },
    { name: 'In Progress', value: 0, fill: 'orange' },
    { name: 'Resolved', value: 36, fill: 'green' },
    { name: 'Overdue', value: 5, fill: 'purple' },
  ];

  const rowStyle = { display: 'flex' , justifyContent: 'center', flexWrap: 'wrap', gap: 16, overflow:'visible' };
  const chartStyle = { width: '100%', maxWidth: 400, aspectRatio: 1, overflow: 'visible', };
  const label = {fill: '#fff'};

  return (
    <div style={rowStyle}>
      <PieChart style={chartStyle} responsive>
        <Pie data={data} dataKey="value" nameKey="name" outerRadius="70%" isAnimationActive={false}>
          <LabelList style={label} dataKey="value" position="inside" />
          <LabelList dataKey="name" position="outside" />
        </Pie>
        <RechartsDevtools />
      </PieChart>
      <RadialBarChart
        style={chartStyle}
        responsive
        data={data}
        innerRadius="20%"
        outerRadius="90%"
        startAngle={90}
        endAngle={-180}
      >
        <RadialBar dataKey="value" isAnimationActive={false}>
          <LabelList dataKey="name" position="insideStart" />
          <LabelList dataKey="value" position="end" />
        </RadialBar>
        <RechartsDevtools />
      </RadialBarChart>
    </div>
  );
}
