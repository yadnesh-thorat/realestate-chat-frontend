import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

function ChartDisplay({ data }) {
  if (!data || data.length === 0) return null;

  
  if (Array.isArray(data) && data[0]?.location) {
    return (
      <div className="chart-container mt-3">
        <h5 className="text-center">📊 Comparison Demand Trend</h5>

        {data.map((locData, index) => (
          <div key={index} className="mt-4">
            <h6>📍 {locData.location}</h6>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={locData.data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="total sold - igr"
                  stroke="#0061A8"
                  strokeWidth={3}
                  dot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ))}
      </div>
    );
  }

  
  return (
    <div className="chart-container mt-3">
      <h5 className="text-center">📈 Market Trend</h5>
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey={
              data[0]["total sold - igr"] !== undefined
                ? "total sold - igr"
                : "total_sales - igr"
            }
            stroke="#28a745"
            strokeWidth={3}
            dot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartDisplay;
