import { useQuery } from "@tanstack/react-query";
import { api } from "@/api/client";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import LeaderboardRow from "../components/LeaderboardRow";

export default function Leaderboard() {
  const { data: partners = [], isLoading } = useQuery({
    queryKey: ["irPartners"],
    queryFn: () => api.irPartners.list(),
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
            <Trophy className="w-5 h-5 text-amber-600" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">Leaderboard</h1>
        </div>
        <p className="text-muted-foreground ml-[52px]">
          See how IR partners rank based on their performance
        </p>
      </div>

      {/* Top 3 Podium */}
      {!isLoading && partners.length >= 3 && (
        <div className="grid grid-cols-3 gap-3 mb-10">
          {[partners[1], partners[0], partners[2]].map((p, idx) => {
            const positions = [2, 1, 3];
            const pos = positions[idx];
            const heights = ["h-28", "h-36", "h-24"];
            const colors = [
              "from-slate-200 to-slate-300",
              "from-amber-200 to-amber-400",
              "from-amber-100 to-amber-200",
            ];
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15, duration: 0.4 }}
                className="flex flex-col items-center"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-2 border-2 border-card shadow-lg">
                  {p.avatar_url ? (
                    <img src={p.avatar_url} alt="" className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <span className="font-bold text-lg text-primary">{p.name?.charAt(0)}</span>
                  )}
                </div>
                <p className="font-bold text-sm text-foreground text-center truncate max-w-full">{p.name}</p>
                <p className="text-xs text-muted-foreground mb-2">{p.total_points || 0} pts</p>
                <div className={`w-full ${heights[idx]} rounded-t-xl bg-gradient-to-b ${colors[idx]} flex items-center justify-center`}>
                  <span className="text-2xl font-extrabold text-foreground/60">#{pos}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Full List */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
        </div>
      ) : partners.length === 0 ? (
        <div className="text-center py-20">
          <Trophy className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground text-lg">No partners yet</p>
          <p className="text-sm text-muted-foreground mt-1">The leaderboard will populate as partners join</p>
        </div>
      ) : (
        <div className="space-y-2">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03, duration: 0.3 }}
            >
              <LeaderboardRow partner={partner} rank={i + 1} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
