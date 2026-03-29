import { useQuery } from "@tanstack/react-query";
import { Gift } from "lucide-react";
import { api } from "@/api/client";
import RewardCard from "@/components/RewardCard";

export default function Rewards() {
  const { data: rewards = [], isLoading } = useQuery({
    queryKey: ["rewards"],
    queryFn: () => api.rewards.list(),
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
            <Gift className="w-5 h-5 text-purple-600" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">Rewards Store</h1>
        </div>
        <p className="text-muted-foreground ml-[52px]">Browse available rewards imported from SQLite</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
        </div>
      ) : rewards.length === 0 ? (
        <div className="text-center py-20">
          <Gift className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground text-lg">No rewards found</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rewards.map((reward) => (
            <RewardCard
              key={reward.id}
              reward={reward}
              onRedeem={() => {}}
              userPoints={0}
              isRedeeming={false}
            />
          ))}
        </div>
      )}
    </div>
  );
}
