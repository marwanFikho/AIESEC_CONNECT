import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import moment from "moment";

const sdgColors = {
  "No Poverty": "bg-red-100 text-red-700",
  "Zero Hunger": "bg-orange-100 text-orange-700",
  "Good Health": "bg-green-100 text-green-700",
  "Quality Education": "bg-red-100 text-red-800",
  "Gender Equality": "bg-rose-100 text-rose-700",
  "Clean Water": "bg-cyan-100 text-cyan-700",
  "Affordable Energy": "bg-yellow-100 text-yellow-700",
  "Decent Work": "bg-pink-100 text-pink-700",
  "Industry Innovation": "bg-orange-100 text-orange-800",
  "Reduced Inequalities": "bg-fuchsia-100 text-fuchsia-700",
  "Sustainable Cities": "bg-amber-100 text-amber-700",
  "Responsible Consumption": "bg-yellow-100 text-yellow-800",
  "Climate Action": "bg-emerald-100 text-emerald-700",
  "Life Below Water": "bg-blue-100 text-blue-700",
  "Life on Land": "bg-lime-100 text-lime-700",
  "Peace Justice": "bg-indigo-100 text-indigo-700",
  "Partnerships": "bg-violet-100 text-violet-700",
};

export default function OpportunityCard({ opportunity }) {
  const statusConfig = {
    open: { label: "Open", className: "bg-emerald-100 text-emerald-700" },
    closing_soon: { label: "Closing Soon", className: "bg-amber-100 text-amber-700" },
    closed: { label: "Closed", className: "bg-red-100 text-red-700" },
  };

  const status = statusConfig[opportunity.status] || statusConfig.open;

  return (
    <div className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      {/* Image */}
      {opportunity.image_url && (
        <div className="h-44 overflow-hidden">
          <img
            src={opportunity.image_url}
            alt={opportunity.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}
      {!opportunity.image_url && (
        <div className="h-32 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
          <span className="text-3xl font-extrabold text-primary/30">{opportunity.project_name?.charAt(0) || "O"}</span>
        </div>
      )}

      <div className="p-5">
        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge variant="secondary" className={sdgColors[opportunity.sdg] || "bg-muted text-muted-foreground"}>
            {opportunity.sdg}
          </Badge>
          <Badge variant="secondary" className={status.className}>
            {status.label}
          </Badge>
          {opportunity.is_featured && (
            <Badge className="bg-primary text-primary-foreground">Featured</Badge>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
          {opportunity.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3">{opportunity.project_name}</p>

        {/* Meta */}
        <div className="space-y-1.5 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            <span>{moment(opportunity.start_date).format("MMM D, YYYY")}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span>{opportunity.duration_weeks} weeks</span>
          </div>
          {opportunity.location && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              <span>{opportunity.location}</span>
            </div>
          )}
        </div>

        {/* Description */}
        {opportunity.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{opportunity.description}</p>
        )}

        {/* Slots */}
        {opportunity.slots_available > 0 && (
          <p className="text-xs font-medium text-accent mb-4">{opportunity.slots_available} slots available</p>
        )}

        {/* Apply Button */}
        {opportunity.apply_link && opportunity.apply_link !== "#" && (
          <a href={opportunity.apply_link} target="_blank" rel="noopener noreferrer">
            <Button className="w-full rounded-xl gap-2" disabled={opportunity.status === "closed"}>
              Apply Now <ExternalLink className="w-3.5 h-3.5" />
            </Button>
          </a>
        )}
      </div>
    </div>
  );
}
