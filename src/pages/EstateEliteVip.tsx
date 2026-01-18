import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useLang } from "@/i18n/LanguageContext";
import { Lock, Building2, Calendar, MessageSquare, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

/**
 * ESTATE ELITE VIP — Gated VIP Section
 * Accessible only via approved access (magic link or role-based access)
 * This is a placeholder structure - authentication will be added later
 */

const ACCENT_COLOR = "#C4A86C";

const cz = {
  title: "VIP Zóna",
  subtitle: "Exkluzivní sekce pro schválené členy Estate Elite",
  earlyAccessTitle: "Projekty v předstihu",
  earlyAccessDesc: "Přístup k novým projektům před veřejností",
  priorityTitle: "Prioritní rezervace",
  priorityDesc: "Informace o možnostech rezervace",
  contactTitle: "Přímý kontakt",
  contactDesc: "Soukromý komunikační kanál s naším týmem",
  exclusiveTitle: "Exkluzivní informace",
  exclusiveDesc: "Interní materiály a analýzy trhu",
  messageTitle: "Soukromá zpráva",
  messagePlaceholder: "Vaše zpráva pro náš VIP tým...",
  sendMessage: "Odeslat zprávu",
  comingSoon: "Připravujeme",
  accessRestricted: "Tato sekce je dostupná pouze pro schválené členy Estate Elite.",
  requestAccess: "Požádat o přístup",
};

const en = {
  title: "VIP Zone",
  subtitle: "Exclusive section for approved Estate Elite members",
  earlyAccessTitle: "Early Access Projects",
  earlyAccessDesc: "Access to new projects before the public",
  priorityTitle: "Priority Reservations",
  priorityDesc: "Information about reservation options",
  contactTitle: "Direct Contact",
  contactDesc: "Private communication channel with our team",
  exclusiveTitle: "Exclusive Information",
  exclusiveDesc: "Internal materials and market analysis",
  messageTitle: "Private Message",
  messagePlaceholder: "Your message for our VIP team...",
  sendMessage: "Send Message",
  comingSoon: "Coming Soon",
  accessRestricted: "This section is available only for approved Estate Elite members.",
  requestAccess: "Request Access",
};

// VIP Project Card Component
const VipProjectCard = ({ title, location, status }: { title: string; location: string; status: string }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div
      className="p-6 bg-white border transition-all duration-300"
      style={{
        borderColor: isHovered ? "rgba(196, 168, 108, 0.3)" : "rgba(0, 0, 0, 0.06)",
        backgroundColor: isHovered ? "rgba(196, 168, 108, 0.02)" : "#FFFFFF",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-start justify-between mb-4">
        <Building2 className="w-8 h-8" style={{ color: isHovered ? ACCENT_COLOR : "#A09A94" }} />
        <span 
          className="text-xs font-display tracking-wider px-2 py-1"
          style={{ backgroundColor: "rgba(196, 168, 108, 0.1)", color: ACCENT_COLOR }}
        >
          {status}
        </span>
      </div>
      <h4 className="font-display text-lg text-foreground mb-1">{title}</h4>
      <p className="text-sm text-muted-foreground">{location}</p>
    </div>
  );
};

// VIP Info Card Component
const VipInfoCard = ({ icon: Icon, title, description }: { icon: any; title: string; description: string }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div
      className="p-6 bg-white border transition-all duration-300"
      style={{
        borderColor: isHovered ? "rgba(196, 168, 108, 0.3)" : "rgba(0, 0, 0, 0.06)",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Icon className="w-8 h-8 mb-4" style={{ color: isHovered ? ACCENT_COLOR : "#A09A94" }} />
      <h4 className="font-display text-base text-foreground mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
};

const EstateEliteVip = () => {
  const { lang } = useLang();
  const t = lang === "en" ? en : cz;
  const { toast } = useToast();
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  // TODO: Add authentication check here
  // For now, showing the gated content structure as a placeholder
  const isAuthenticated = false; // This will be replaced with actual auth check

  const handleSendMessage = async () => {
    if (!message.trim()) return;
    
    setIsSending(true);
    try {
      await supabase.functions.invoke("send-contact-email", {
        body: {
          name: "VIP Member",
          email: "vip@member.com", // Will be replaced with actual user email
          phone: "",
          subject: "Estate Elite – VIP Private Message",
          message: message,
          language: lang,
          gdprConsent: true,
        },
      });
      
      toast({
        title: lang === "en" ? "Message sent" : "Zpráva odeslána",
        description: lang === "en" ? "We will respond shortly." : "Odpovíme vám co nejdříve.",
      });
      setMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: lang === "en" ? "Error" : "Chyba",
        description: lang === "en" ? "Failed to send message." : "Nepodařilo se odeslat zprávu.",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };

  // Access restricted view
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        
        <section className="pt-32 pb-20 bg-ivory">
          <div className="container-luxury">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-lg mx-auto text-center"
            >
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                <Lock className="w-8 h-8 text-accent" />
              </div>
              <h1 className="text-foreground text-3xl mb-4">Estate Elite VIP</h1>
              <p className="text-muted-foreground mb-8">{t.accessRestricted}</p>
              <Button
                onClick={() => window.location.href = `/${lang}/estate-elite`}
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-display tracking-wide"
              >
                {t.requestAccess}
              </Button>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  // VIP content view (will be visible after authentication)
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="pt-24 pb-12 bg-ivory">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 lg:w-12 h-[1px]" style={{ backgroundColor: ACCENT_COLOR, opacity: 0.4 }} />
              <span className="text-accent text-sm font-display tracking-wider">VIP ACCESS</span>
            </div>
            <h1 className="text-foreground mb-4">{t.title}</h1>
            <p className="text-lg text-muted-foreground font-body font-light leading-relaxed">
              {t.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Early Access Projects */}
      <section className="py-16 lg:py-20">
        <div className="container-luxury">
          <h2 className="text-foreground text-2xl font-display mb-8">{t.earlyAccessTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <VipProjectCard 
              title="Rezidence Vinohrady" 
              location="Praha 2" 
              status={t.comingSoon}
            />
            <VipProjectCard 
              title="Bytový dům Letná" 
              location="Praha 7" 
              status={t.comingSoon}
            />
            <VipProjectCard 
              title="Villa Residence" 
              location="Brno" 
              status={t.comingSoon}
            />
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <VipInfoCard icon={Building2} title={t.earlyAccessTitle} description={t.earlyAccessDesc} />
            <VipInfoCard icon={Calendar} title={t.priorityTitle} description={t.priorityDesc} />
            <VipInfoCard icon={MessageSquare} title={t.contactTitle} description={t.contactDesc} />
            <VipInfoCard icon={FileText} title={t.exclusiveTitle} description={t.exclusiveDesc} />
          </div>
        </div>
      </section>

      {/* Private Contact Form */}
      <section className="py-16 lg:py-20">
        <div className="container-luxury">
          <div className="max-w-xl mx-auto">
            <div className="bg-white p-8 lg:p-10 border border-border/30">
              <h3 className="text-foreground text-xl font-display tracking-wide mb-6">{t.messageTitle}</h3>
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.messagePlaceholder}
                rows={4}
                className="bg-white text-foreground placeholder:text-muted-foreground/60 border-border/50 focus:border-accent/50 mb-4"
              />
              <Button
                onClick={handleSendMessage}
                disabled={isSending || !message.trim()}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-display tracking-wide"
              >
                {t.sendMessage}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EstateEliteVip;
