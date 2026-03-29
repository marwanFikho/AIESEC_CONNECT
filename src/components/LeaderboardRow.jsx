import { Trophy, Medal, Award } from "lucide-react";

const rankIcons = {
  1: { icon: Trophy, color: "text-amber-500", bg: "bg-amber-100" },
  2: { icon: Medal, color: "text-slate-400", bg: "bg-slate-100" },
  3: { icon: Award, color: "text-amber-700", bg: "bg-amber-50" },
};

export default function LeaderboardRow({ partner, rank, isHighlighted }) {
  const rankConfig = rankIcons[rank];

  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-200 ${
        isHighlighted
          ? "bg-primary/5 border border-primary/20"
          : "bg-card border border-border hover:border-primary/20 hover:shadow-sm"
      }`}
    >
      {/* Rank */}
      <div className="flex-shrink-0 w-10 text-center">
        {rankConfig ? (
          <div className={`w-10 h-10 rounded-full ${rankConfig.bg} flex items-center justify-center`}>
            <rankConfig.icon className={`w-5 h-5 ${rankConfig.color}`} />
          </div>
        ) : (
          <span className="text-lg font-bold text-muted-foreground">#{rank}</span>
        )}
      </div>

      {/* Avatar & Name */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
          {partner.avatar_url ? (
            <img src={partner.avatar_url} alt="" className="w-10 h-10 rounded-full object-cover" />
          ) : (
            <span className="font-bold text-sm text-primary">{partner.name?.charAt(0)}</span>
          )}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-foreground truncate">{partner.name}</p>
          <p className="text-xs text-muted-foreground truncate">{partner.entity_name}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="hidden sm:flex items-center gap-6 text-center">
        <div>
          <p className="text-xs text-muted-foreground">Sent</p>
          <p className="font-bold text-foreground">{partner.applicants_sent || 0}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Approved</p>
          <p className="font-bold text-foreground">{partner.approved_eps || 0}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Realized</p>
          <p className="font-bold text-foreground">{partner.realized_eps || 0}</p>
        </div>
      </div>

      {/* Points */}
      <div className="flex-shrink-0 text-right">
        <p className="text-xl font-extrabold text-primary">{partner.total_points || 0}</p>
        <p className="text-[10px] text-muted-foreground uppercase tracking-wide">Points</p>
      </div>
    </div>
  );
}
