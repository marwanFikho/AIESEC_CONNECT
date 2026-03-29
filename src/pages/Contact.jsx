import { useQuery } from "@tanstack/react-query";
import { api } from "@/api/client";
import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle } from "lucide-react";
import ContactCard from "../components/ContactCard";

export default function Contact() {
  const { data: contacts = [], isLoading } = useQuery({
    queryKey: ["contacts"],
    queryFn: () => api.contacts.list(),
  });

  // Group contacts by project
  const grouped = contacts.reduce((acc, c) => {
    const key = c.project || "General Team";
    if (!acc[key]) acc[key] = [];
    acc[key].push(c);
    return acc;
  }, {});

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
            <Phone className="w-5 h-5 text-blue-600" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">Contact Hub</h1>
        </div>
        <p className="text-muted-foreground ml-[52px]">
          Reach out to our IGV team directly — we're here to help
        </p>
      </div>

      {/* Contacts by Project */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
        </div>
      ) : contacts.length === 0 ? (
        <div className="text-center py-20">
          <Phone className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground text-lg">No contacts added yet</p>
        </div>
      ) : (
        <div className="space-y-10">
          {Object.entries(grouped).map(([project, members]) => (
            <div key={project}>
              <h2 className="font-bold text-foreground mb-4 text-lg">{project}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {members.map((contact, i) => (
                  <motion.div
                    key={contact.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <ContactCard contact={contact} />
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
