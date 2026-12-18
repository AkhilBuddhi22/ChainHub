'use client';

import {addDays, differenceInDays, formatISO9075, parseISO} from "date-fns";
import {CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis} from "recharts";
import {useEffect, useState} from "react";


export default function Chart({data}) {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!data.length) {
    return <p className="text-center text-gray-500">No views yet.</p>;
  }
  const xLabelKey = Object.keys(data[0]).find(key => key !== 'date');

  const dataWithoutGaps = [];
  data.forEach((value, index) => {
    const date = value.date;
    dataWithoutGaps.push({
      date,
      [xLabelKey]: value?.[xLabelKey] || 0,
    });
    const nextDate = data?.[index + 1]?.date;
    if (date && nextDate) {
      const daysBetween = differenceInDays(
        parseISO(nextDate),
        parseISO(date)
      );
      if (daysBetween > 0) {
        for (let i = 1; i < daysBetween; i++) {
          const dateBetween = formatISO9075(
            addDays(parseISO(date), i)
          ).split(' ')[0];
          dataWithoutGaps.push({
            date: dateBetween,
            [xLabelKey]: 0,
          })
        }
      }
    }
  });

  return (
    <div>
      {!isMounted ? (
        <div className="h-[200px] w-full" aria-hidden="true" />
      ) : (
        <LineChart
          id="page-views-chart"
          width={800}
          height={200}
          data={dataWithoutGaps}
          style={{width: '100%', height: '200px'}}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid horizontal={false} strokeWidth="1" stroke="#e2e8f0" />
          <XAxis dataKey="date" axisLine={false} tickLine={false} tickMargin={10} tick={{fill:'#94a3b8', fontSize:12}} />
          <YAxis axisLine={false} tickLine={false} tickMargin={10} tick={{fill:'#94a3b8', fontSize:12}} />
          <Tooltip contentStyle={{borderRadius: 12, borderColor: '#e2e8f0', boxShadow: '0 12px 30px rgba(15, 23, 42, .08)'}} />
          <Line
            type="monotone"
            dataKey={xLabelKey}
            stroke="#4f46e5"
            strokeWidth="3"
            dot={{r: 4, fill: '#4f46e5'}}
            activeDot={{r: 5}} />
        </LineChart>
      )}
    </div>
  );
}
