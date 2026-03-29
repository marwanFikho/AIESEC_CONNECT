import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/api/client";
import { motion } from "framer-motion";
import { LayoutDashboard, Star, Send, CheckCircle, Users, TrendingUp, History, ClipboardList } from "lucide-react";
import StatsCard from "../components/StatsCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import moment from "moment";

export default function Dashboard() {
  const [selectedPartnerId, setSelectedPartnerId] = useState("");

  const { data: partners = [], isLoading: loadingPartners } = useQuery({
    queryKey: ["irPartners"],
    queryFn: () => api.irPartners.list(),
  });

  const { data: transactions = [], isLoading: loadingTx } = useQuery({
    queryKey: ["transactions", selectedPartnerId],
    queryFn: () =>
      selectedPartnerId
        ? api.pointTransactions.list(selectedPartnerId)
        : Promise.resolve([]),
    enabled: !!selectedPartnerId,
  });

  const partner = partners.find((p) => p.id === selectedPartnerId);

  // Auto-select first partner
  useEffect(() => {
    if (partners.length > 0 && !selectedPartnerId) {
      setSelectedPartnerId(partners[0].id);
    }
  }, [partners, selectedPartnerId]);

  const rank = partners.findIndex((p) => p.id === selectedPartnerId) + 1;

  const actionTypeLabels = {
    applicant_sent: "Applicant Sent",
    ep_approved: "EP Approved",
    ep_realized: "EP Realized",
    reward_redeemed: "Reward Redeemed",
    bonus: "Bonus Points",
  };

  const actionTypeColors = {
    applicant_sent: "bg-blue-100 text-blue-700",
    ep_approved: "bg-emerald-100 text-emerald-700",
    ep_realized: "bg-purple-100 text-purple-700",
    reward_redeemed: "bg-red-100 text-red-700",
    bonus: "bg-amber-100 text-amber-700",
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5 text-emerald-600" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">Dashboard</h1>
          </div>
          <p className="text-muted-foreground ml-[52px]">Track your performance and points</p>
        </div>

        <Select value={selectedPartnerId} onValueChange={setSelectedPartnerId}>
          <SelectTrigger className="w-full sm:w-64 rounded-xl h-11">
            <SelectValue placeholder="Select IR Partner" />
          </SelectTrigger>
          <SelectContent>
            {partners.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name} — {p.entity_name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {loadingPartners ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
        </div>
      ) : !partner ? (
        <div className="text-center py-20">
          <LayoutDashboard className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground text-lg">Select a partner to view their dashboard</p>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard
              icon={Star}
              label="Total Points"
              value={partner.total_points || 0}
              color="bg-primary/10 text-primary"
            />
            <StatsCard
              icon={TrendingUp}
              label="Current Rank"
              value={`#${rank}`}
              color="bg-amber-100 text-amber-600"
              subtext={`of ${partners.length} partners`}
            />
            <StatsCard
              icon={Send}
              label="Applicants Sent"
              value={partner.applicants_sent || 0}
              color="bg-blue-100 text-blue-600"
            />
            <StatsCard
              icon={CheckCircle}
              label="Approved EPs"
              value={partner.approved_eps || 0}
              color="bg-emerald-100 text-emerald-600"
            />
          </div>

          {/* Additional Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <StatsCard
              icon={Users}
              label="Realized EPs"
              value={partner.realized_eps || 0}
              color="bg-purple-100 text-purple-600"
            />
            <div className="bg-card rounded-2xl border border-border p-5">
              <p className="text-sm text-muted-foreground mb-1">Conversion Rate</p>
              <p className="text-3xl font-extrabold text-foreground">
                {partner.applicants_sent
                  ? Math.round((partner.realized_eps / partner.applicants_sent) * 100)
                  : 0}
                %
              </p>
              <p className="text-xs text-muted-foreground mt-1">Realized / Sent</p>
            </div>
          </div>

          {/* Submit Achievements */}
          <div className="mb-6">
            <a
              href="https://forms.gle/J4bp4TzZwhFGcxAn9"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground font-semibold rounded-2xl py-3 hover:bg-primary/90 transition-colors"
            >
              <ClipboardList className="w-5 h-5" />
              Submit Your Achievements
            </a>
          </div>

          {/* Point History */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center gap-2">
              <History className="w-4 h-4 text-muted-foreground" />
              <h2 className="font-bold text-foreground">Points History</h2>
            </div>

            {loadingTx ? (
              <div className="flex justify-center py-12">
                <div className="w-6 h-6 border-3 border-muted border-t-primary rounded-full animate-spin" />
              </div>
            ) : transactions.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No transactions yet
              </div>
            ) : (
              <div className="divide-y divide-border">
                {transactions.map((tx) => (
                  <div key={tx.id} className="px-5 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-medium px-2.5 py-1 rounded-lg ${
                          actionTypeColors[tx.action_type] || "bg-muted text-muted-foreground"
                        }`}
                      >
                        {actionTypeLabels[tx.action_type] || tx.action_type}
                      </span>
                      {tx.description && (
                        <span className="text-sm text-muted-foreground hidden sm:inline">{tx.description}</span>
                      )}
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${tx.points >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                        {tx.points >= 0 ? "+" : ""}
                        {tx.points}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {moment(tx.created_date).fromNow()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
