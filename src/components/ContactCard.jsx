import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactCard({ contact }) {
  return (
    <div className="bg-card rounded-2xl border border-border p-5 hover:border-primary/20 hover:shadow-md transition-all duration-300">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
          {contact.photo_url ? (
            <img src={contact.photo_url} alt="" className="w-14 h-14 rounded-xl object-cover" />
          ) : (
            <span className="text-xl font-bold text-primary">{contact.name?.charAt(0)}</span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-foreground">{contact.name}</h3>
          <p className="text-sm text-primary font-medium">{contact.role}</p>
          {contact.project && (
            <p className="text-xs text-muted-foreground mt-0.5">{contact.project}</p>
          )}
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        {contact.email && (
          <a href={`mailto:${contact.email}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full rounded-lg gap-2 text-xs">
              <Mail className="w-3.5 h-3.5" /> Email
            </Button>
          </a>
        )}
        {contact.whatsapp && (
          <a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button size="sm" className="w-full rounded-lg gap-2 text-xs bg-emerald-600 hover:bg-emerald-700">
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </Button>
          </a>
        )}
      </div>
    </div>
  );
}
