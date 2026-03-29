import { Gift, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const categoryLabels = {
  discount: "Discount",
  priority_matching: "Priority Matching",
  marketing: "Marketing",
  partnership: "Partnership",
  exclusive: "Exclusive",
};

const categoryColors = {
  discount: "bg-emerald-100 text-emerald-700",
  priority_matching: "bg-blue-100 text-blue-700",
  marketing: "bg-purple-100 text-purple-700",
  partnership: "bg-amber-100 text-amber-700",
  exclusive: "bg-rose-100 text-rose-700",
};

export default function RewardCard({ reward, onRedeem, userPoints = 0, isRedeeming }) {
  const canAfford = userPoints >= reward.points_cost;

  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/20 hover:shadow-md transition-all duration-300">
      {reward.image_url ? (
        <div className="h-40 overflow-hidden">
          <img src={reward.image_url} alt={reward.title} className="w-full h-full object-cover" />
        </div>
      ) : (
        <div className="h-32 bg-gradient-to-br from-primary/5 to-accent/10 flex items-center justify-center">
          <Gift className="w-10 h-10 text-primary/20" />
        </div>
      )}

      <div className="p-5">
        <Badge variant="secondary" className={categoryColors[reward.category] || "bg-muted"}>
          {categoryLabels[reward.category] || reward.category}
        </Badge>

        <h3 className="text-lg font-bold text-foreground mt-3 mb-1">{reward.title}</h3>
        {reward.description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{reward.description}</p>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="font-extrabold text-lg text-foreground">{reward.points_cost}</span>
            <span className="text-xs text-muted-foreground">pts</span>
          </div>

          {reward.quantity_available != null && (
            <span className="text-xs text-muted-foreground">{reward.quantity_available} left</span>
          )}
        </div>

        <Button
          className="w-full mt-4 rounded-xl gap-2"
          disabled={!canAfford || !reward.is_available || isRedeeming}
          onClick={() => onRedeem(reward)}
        >
          {isRedeeming ? (
            <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
          ) : canAfford ? (
            <>
              <Gift className="w-4 h-4" /> Redeem
            </>
          ) : (
            `Need ${reward.points_cost - userPoints} more pts`
          )}
        </Button>
      </div>
    </div>
  );
}
