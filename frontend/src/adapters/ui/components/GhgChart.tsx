import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

interface ChartData {
    routeId: string;
    ghgIntensity: number;
}

interface Props {
    data: ChartData[];
}

export default function GhgChart({ data }: Props) {

    return (
        <div className="mt-8 h-80">

            <ResponsiveContainer width="100%" height="100%">

                <BarChart data={data}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="routeId" />

                    <YAxis />

                    <Tooltip />

                    <Bar dataKey="ghgIntensity" fill="#3b82f6" />

                </BarChart>

            </ResponsiveContainer>

        </div>
    );
}