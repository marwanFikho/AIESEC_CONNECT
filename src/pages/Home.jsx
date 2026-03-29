import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Globe, Trophy, BarChart3, Gift, Zap, TrendingUp, Users, Target } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Globe,
    title: "Opportunities Hub",
    desc: "Browse all IGV opportunities, filter by SDG, duration & more",
    color: "bg-blue-500/10 text-blue-600",
    link: "/opportunities",
  },
  {
    icon: Trophy,
    title: "Competition System",
    desc: "Earn points for every action — compete with other IR partners",
    color: "bg-amber-500/10 text-amber-600",
    link: "/leaderboard",
  },
  {
    icon: BarChart3,
    title: "Performance Dashboard",
    desc: "Track your stats, ranking, and progress in real-time",
    color: "bg-emerald-500/10 text-emerald-600",
    link: "/dashboard",
  },
  {
    icon: Gift,
    title: "Rewards Store",
    desc: "Redeem points for discounts, priority matching & more",
    color: "bg-purple-500/10 text-purple-600",
    link: "/rewards",
  },
];

const stats = [
  { value: "50+", label: "Opportunities", icon: Target },
  { value: "30+", label: "IR Partners", icon: Users },
  { value: "95%", label: "Match Rate", icon: TrendingUp },
  { value: "24h", label: "Avg Response", icon: Zap },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <Zap className="w-3.5 h-3.5" />
              AIESEC in Helwan — IGV Program
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight tracking-tight"
            >
              Discover.{" "}
              <span className="text-primary">Apply.</span>{" "}
              <span className="text-accent">Grow.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl"
            >
              Your one-stop platform to explore IGV opportunities, track performance,
              compete with partners, and earn rewards. All in one place.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link to="/opportunities">
                <Button size="lg" className="rounded-xl gap-2 text-base px-6 h-12 shadow-lg shadow-primary/25">
                  Explore Opportunities
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/leaderboard">
                <Button size="lg" variant="outline" className="rounded-xl gap-2 text-base px-6 h-12">
                  <Trophy className="w-4 h-4" />
                  View Leaderboard
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-card rounded-2xl border border-border p-5 text-center"
            >
              <stat.icon className="w-5 h-5 mx-auto text-primary mb-2" />
              <p className="text-2xl sm:text-3xl font-extrabold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground">
            Everything You Need
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
            A complete ecosystem for opportunity discovery, performance tracking, and partner engagement.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <Link
                to={feature.link}
                className="block group bg-card rounded-2xl border border-border p-6 sm:p-8 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary/80 p-8 sm:p-12 lg:p-16 text-center"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary-foreground mb-4">
              Ready to Start?
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-lg mx-auto mb-8">
              Apply more → Earn points → Get rewards → Grow together
            </p>
            <Link to="/opportunities">
              <Button
                size="lg"
                className="rounded-xl gap-2 text-base px-8 h-12 bg-white text-primary hover:bg-white/90 shadow-xl"
              >
                Get Started Now
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
