"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

const data = [
  {
    name: "Sun",
    sale: 4000,
  },
  {
    name: "Mon",
    sale: 3000,
  },
  {
    name: "Tue",
    sale: 2000,
  },
  {
    name: "Wed",
    sale: 2780,
  },
  {
    name: "Thu",
    sale: 1890,
  },
  {
    name: "Fri",
    sale: 2390,
  },
  {
    name: "Sat",
    sale: 3490,
  },
];

const SalesGraph = () => {
  const { theme } = useTheme();

  return (
    <div className="w-full bg-white dark:bg-gray-800 shadow-md rounded-lg p-4 flex flex-col gap-4 h-[350px]">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold dark:text-white text-gray-500">
          Sales
        </h1>
        <Image
          src={theme === "dark" ? "/more.png" : "/moreDark.png"}
          alt="More"
          width={20}
          height={20}
          className="cursor-pointer"
          suppressHydrationWarning
        />
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart width={500} height={300} data={data} barSize={20}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ddd" />
          <XAxis
            dataKey="name"
            axisLine={false}
            tick={{ fill: "gray" }}
            tickLine={false}
          />
          <YAxis />
          <Tooltip contentStyle={{ borderRadius: "10px", borderColor: "lightgray", backgroundColor: "white", color: "black" }} />
          <Legend align="left" verticalAlign="top" wrapperStyle={{ paddingTop: "20px", paddingBottom: "40px"}} />
          <Bar
            dataKey="sale"
            fill="#8B5CF6"
            activeBar={<Rectangle fill="pink" stroke="blue" />}
            legendType="circle"
            radius={[10, 10, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesGraph;
