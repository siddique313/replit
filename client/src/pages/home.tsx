import { BookingWidget } from "@/components/BookingWidget";
import arenaImage from "@assets/generated_images/dramatic_indoor_futsal_and_cricket_arena_with_neon_lighting.png";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      
      {/* Hero Section Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40 z-10" />
        <img 
          src={arenaImage} 
          alt="Gilgit Futsal Arena" 
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20 flex flex-col items-center justify-center min-h-screen">
        
        {/* Header / Brand */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 space-y-4"
        >
          <h1 className="text-6xl md:text-8xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            GILGIT <span className="text-primary drop-shadow-[0_0_20px_rgba(34,197,94,0.6)]">FUTSAL</span> ARENA
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light tracking-wide">
            The premier destination for indoor Cricket & Futsal. 
            <span className="block mt-2 text-white font-medium">Book your slot now. Play like a pro.</span>
          </p>
        </motion.div>

        {/* Booking Widget */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full"
        >
          <BookingWidget />
        </motion.div>

        {/* Footer Info */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 text-center text-muted-foreground text-sm"
        >
          <p>© 2025 Gilgit Futsal Arena. All rights reserved.</p>
          <p className="mt-2 flex items-center justify-center gap-2">
            <span>📍 Gilgit City</span>
            <span>•</span>
            <span>📞 +92 3XX XXXXXXX</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
