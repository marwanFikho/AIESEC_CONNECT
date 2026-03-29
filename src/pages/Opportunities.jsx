import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/api/client";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import OpportunityCard from "../components/OpportunityCard";
import FilterBar from "../components/FilterBar";

export default function Opportunities() {
  const [search, setSearch] = useState("");
  const [sdgFilter, setSdgFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const { data: opportunities = [], isLoading } = useQuery({
    queryKey: ["opportunities"],
    queryFn: () => api.opportunities.list(),
  });

  const filtered = opportunities.filter((opp) => {
    const matchSearch =
      !search ||
      opp.title?.toLowerCase().includes(search.toLowerCase()) ||
      opp.project_name?.toLowerCase().includes(search.toLowerCase()) ||
      opp.description?.toLowerCase().includes(search.toLowerCase());
    const matchSdg = sdgFilter === "all" || opp.sdg === sdgFilter;
    const matchStatus = statusFilter === "all" || opp.status === statusFilter;
    return matchSearch && matchSdg && matchStatus;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Globe className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">Opportunities Hub</h1>
        </div>
        <p className="text-muted-foreground ml-[52px]">
          Browse all available IGV opportunities and apply directly
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8">
        <FilterBar
          search={search}
          setSearch={setSearch}
          sdgFilter={sdgFilter}
          setSdgFilter={setSdgFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <Globe className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground text-lg">No opportunities found</p>
          <p className="text-sm text-muted-foreground mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((opp, i) => (
            <motion.div
              key={opp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <OpportunityCard opportunity={opp} />
            </motion.div>
          ))}
        </div>
      )}

      {/* Count */}
      {!isLoading && filtered.length > 0 && (
        <p className="text-center text-sm text-muted-foreground mt-8">
          Showing {filtered.length} of {opportunities.length} opportunities
        </p>
      )}
    </div>
  );
}
