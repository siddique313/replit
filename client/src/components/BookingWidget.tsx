import { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Trophy, CheckCircle2, Clock } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

type Sport = "futsal" | "cricket";

const TIME_SLOTS = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
  "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM",
  "09:00 PM", "10:00 PM", "11:00 PM"
];

export function BookingWidget() {
  const [date, setDate] = useState<Date>(new Date());
  const [sport, setSport] = useState<Sport>("futsal");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  
  const { toast } = useToast();

  const handleBookClick = () => {
    if (!selectedSlot) {
      toast({
        title: "Select a slot",
        description: "Please choose a time slot to continue.",
        variant: "destructive",
      });
      return;
    }
    setIsBookingModalOpen(true);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsBookingModalOpen(false);
      setIsSuccessModalOpen(true);
      
      // Reset form
      setName("");
      setPhone("");
    }, 1500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-card border border-border/50 rounded-xl shadow-2xl overflow-hidden backdrop-blur-sm relative z-10">
      <div className="p-6 md:p-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Left Column: Date & Sport */}
          <div className="flex-1 space-y-8">
            <div>
              <Label className="text-muted-foreground uppercase tracking-widest text-xs font-bold mb-4 block">Select Sport</Label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setSport("futsal")}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-300",
                    sport === "futsal" 
                      ? "border-primary bg-primary/10 text-primary shadow-[0_0_20px_rgba(34,197,94,0.2)]" 
                      : "border-muted hover:border-muted-foreground/50 text-muted-foreground"
                  )}
                >
                  <Trophy className="w-8 h-8 mb-2" />
                  <span className="font-heading text-xl uppercase tracking-wide">Futsal</span>
                </button>
                <button
                  onClick={() => setSport("cricket")}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-300",
                    sport === "cricket" 
                      ? "border-primary bg-primary/10 text-primary shadow-[0_0_20px_rgba(34,197,94,0.2)]" 
                      : "border-muted hover:border-muted-foreground/50 text-muted-foreground"
                  )}
                >
                  <Trophy className="w-8 h-8 mb-2" />
                  <span className="font-heading text-xl uppercase tracking-wide">Cricket</span>
                </button>
              </div>
            </div>

            <div>
              <Label className="text-muted-foreground uppercase tracking-widest text-xs font-bold mb-4 block">Select Date</Label>
              <div className="bg-background/50 rounded-lg border border-border p-4 flex justify-center">
                <DayPicker
                  mode="single"
                  selected={date}
                  onSelect={(d) => d && setDate(d)}
                  className="p-0"
                  classNames={{
                    day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                    day_today: "bg-accent text-accent-foreground",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right Column: Time Slots */}
          <div className="flex-1 space-y-6">
            <div>
              <div className="flex justify-between items-center mb-4">
                <Label className="text-muted-foreground uppercase tracking-widest text-xs font-bold">Available Slots</Label>
                <span className="text-primary font-heading text-lg">3000 PKR / Hour</span>
              </div>
              
              <div className="grid grid-cols-3 gap-3 h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {TIME_SLOTS.map((slot) => (
                  <motion.button
                    key={slot}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedSlot(slot)}
                    className={cn(
                      "py-3 px-2 rounded-md text-sm font-medium border transition-all",
                      selectedSlot === slot
                        ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                        : "bg-background/50 border-border hover:border-primary/50 text-foreground"
                    )}
                  >
                    {slot}
                  </motion.button>
                ))}
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full font-heading text-2xl uppercase tracking-wider py-6 shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:shadow-[0_0_50px_rgba(34,197,94,0.5)] transition-all duration-300"
              onClick={handleBookClick}
            >
              Book Slot
            </Button>
          </div>
        </div>
      </div>

      {/* Booking Form Modal */}
      <Dialog open={isBookingModalOpen} onOpenChange={setIsBookingModalOpen}>
        <DialogContent className="sm:max-w-[425px] bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-heading text-3xl uppercase text-primary">Confirm Booking</DialogTitle>
            <DialogDescription>
              Complete your booking for {sport} on {format(date, "MMMM do")} at {selectedSlot}.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleConfirmBooking} className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
                className="bg-background/50 border-border focus:border-primary"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="03XX-XXXXXXX"
                required
                className="bg-background/50 border-border focus:border-primary"
              />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={isLoading} className="w-full font-heading text-xl uppercase">
                {isLoading ? "Processing..." : "Confirm & Pay 3000 PKR"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Success Modal */}
      <Dialog open={isSuccessModalOpen} onOpenChange={setIsSuccessModalOpen}>
        <DialogContent className="sm:max-w-[425px] bg-card border-border text-center">
          <div className="flex flex-col items-center justify-center py-6 space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-2">
                <CheckCircle2 className="w-12 h-12 text-primary" />
              </div>
            </motion.div>
            <DialogTitle className="font-heading text-4xl uppercase text-white">Booking Confirmed!</DialogTitle>
            <DialogDescription className="text-lg">
              Your slot for <span className="text-primary font-bold uppercase">{sport}</span> has been booked.
            </DialogDescription>
            <div className="bg-background/50 p-4 rounded-lg w-full text-left space-y-2 border border-border">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date:</span>
                <span className="font-medium">{format(date, "MMMM do, yyyy")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Time:</span>
                <span className="font-medium">{selectedSlot}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-2 mt-2">
                <span className="text-muted-foreground">Total Paid:</span>
                <span className="font-bold text-primary">3000 PKR</span>
              </div>
            </div>
            <Button onClick={() => setIsSuccessModalOpen(false)} className="w-full mt-4 font-heading text-xl uppercase">
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
