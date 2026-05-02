import { X, Ruler, Clock, Weight, Box } from 'lucide-react';
import measurementsData from '../data/measurements.json';

interface MeasurementsTableProps {
  onClose: () => void;
}

export default function MeasurementsTable({ onClose }: MeasurementsTableProps) {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#171717] rounded-3xl border-2 border-[#9E7FFF] max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#9E7FFF]/20 to-[#f472b6]/20 border-b border-[#2F2F2F] p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Ruler className="w-6 h-6 text-[#9E7FFF]" />
              <h2 className="text-2xl font-bold text-white">M&M 3e Measurements Table</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#262626] rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-[#A3A3A3]" />
            </button>
          </div>
          <p className="text-sm text-[#A3A3A3] mt-2">
            Reference table for power ranks and their real-world measurements
          </p>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead className="sticky top-0 bg-[#262626] z-10">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-white border-b-2 border-[#9E7FFF]">
                    Rank
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-white border-b-2 border-[#9E7FFF]">
                    <div className="flex items-center gap-2">
                      <Weight className="w-4 h-4 text-[#38bdf8]" />
                      Mass
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-white border-b-2 border-[#9E7FFF]">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#f472b6]" />
                      Time
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-white border-b-2 border-[#9E7FFF]">
                    <div className="flex items-center gap-2">
                      <Ruler className="w-4 h-4 text-[#10b981]" />
                      Distance
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-white border-b-2 border-[#9E7FFF]">
                    <div className="flex items-center gap-2">
                      <Box className="w-4 h-4 text-[#f59e0b]" />
                      Volume
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {measurementsData.ranks.map((measurement, index) => (
                  <tr
                    key={measurement.rank}
                    className={`
                      border-b border-[#2F2F2F] hover:bg-[#262626]/50 transition-colors
                      ${measurement.rank === 0 ? 'bg-[#9E7FFF]/5' : ''}
                    `}
                  >
                    <td className="px-4 py-3">
                      <span className={`
                        inline-flex items-center justify-center w-10 h-10 rounded-lg font-bold
                        ${measurement.rank < 0 
                          ? 'bg-[#ef4444]/10 text-[#ef4444]' 
                          : measurement.rank === 0
                          ? 'bg-[#9E7FFF]/20 text-[#9E7FFF]'
                          : 'bg-[#10b981]/10 text-[#10b981]'
                        }
                      `}>
                        {measurement.rank}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#A3A3A3]">
                      {measurement.mass}
                    </td>
                    <td className="px-4 py-3 text-sm text-[#A3A3A3]">
                      {measurement.time}
                    </td>
                    <td className="px-4 py-3 text-sm text-[#A3A3A3]">
                      {measurement.distance}
                    </td>
                    <td className="px-4 py-3 text-sm text-[#A3A3A3]">
                      {measurement.volume}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div className="mt-6 p-4 bg-[#262626] rounded-xl border border-[#2F2F2F]">
            <h3 className="text-sm font-semibold text-white mb-3">Usage Notes</h3>
            <ul className="space-y-2 text-sm text-[#A3A3A3]">
              <li className="flex items-start gap-2">
                <span className="text-[#9E7FFF] mt-0.5">•</span>
                <span><strong className="text-white">Movement Powers</strong> (Flight, Speed, Swimming, etc.) use <strong className="text-[#10b981]">Distance</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9E7FFF] mt-0.5">•</span>
                <span><strong className="text-white">Strength Powers</strong> (Enhanced Strength, Move Object) use <strong className="text-[#38bdf8]">Mass</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9E7FFF] mt-0.5">•</span>
                <span><strong className="text-white">Time Powers</strong> (Quickness) use <strong className="text-[#f472b6]">Time</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9E7FFF] mt-0.5">•</span>
                <span><strong className="text-white">Area Powers</strong> (Create, Environment) use <strong className="text-[#f59e0b]">Volume</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9E7FFF] mt-0.5">•</span>
                <span>Ranks above 20 are considered <strong className="text-white">Cosmic/Immeasurable</strong></span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
