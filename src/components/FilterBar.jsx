import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const sdgOptions = [
  "No Poverty", "Zero Hunger", "Good Health", "Quality Education",
  "Gender Equality", "Clean Water", "Affordable Energy", "Decent Work",
  "Industry Innovation", "Reduced Inequalities", "Sustainable Cities",
  "Responsible Consumption", "Climate Action", "Life Below Water",
  "Life on Land", "Peace Justice", "Partnerships"
];

export default function FilterBar({ search, setSearch, sdgFilter, setSdgFilter, statusFilter, setStatusFilter }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search opportunities..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 rounded-xl h-11"
        />
      </div>
      <Select value={sdgFilter} onValueChange={setSdgFilter}>
        <SelectTrigger className="w-full sm:w-48 rounded-xl h-11">
          <SlidersHorizontal className="w-4 h-4 mr-2" />
          <SelectValue placeholder="All SDGs" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All SDGs</SelectItem>
          {sdgOptions.map((sdg) => (
            <SelectItem key={sdg} value={sdg}>{sdg}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={statusFilter} onValueChange={setStatusFilter}>
        <SelectTrigger className="w-full sm:w-40 rounded-xl h-11">
          <SelectValue placeholder="All Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="open">Open</SelectItem>
          <SelectItem value="closing_soon">Closing Soon</SelectItem>
          <SelectItem value="closed">Closed</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
