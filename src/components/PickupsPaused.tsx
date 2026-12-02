import { Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { WhatsAppFAB, WhatsAppIcon, WhatsAppLink } from "@/components/whatsapp-button";
import { PAUSED_MESSAGE, PAUSED_TITLE } from "@/lib/operations";

/** Card shown where the booking form used to be */
export function PickupsPausedCard() {
  return (
    <div
      className="rounded-3xl border border-amber-500/30 bg-amber-500/5 p-6 sm:p-10 text-center"
      style={{ boxShadow: "var(--shadow-elegant)" }}
    >
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{PAUSED_TITLE}</h2>
      <p className="mt-3 text-muted-foreground max-w-md mx-auto">{PAUSED_MESSAGE}</p>
      <WhatsAppLink className="mt-6 inline-flex">
        <Button size="lg" className="rounded-full px-7 bg-emerald-600 hover:bg-emerald-700 cursor-pointer">
          <WhatsAppIcon className="h-5 w-5" />
          Chat on WhatsApp
        </Button>
      </WhatsAppLink>
    </div>
  );
}

/** Whole page for login, My Bookings and admin while pickups are paused */
export function PickupsPausedPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-2xl px-4 py-16 sm:py-24">
        <PickupsPausedCard />
        <p className="mt-6 text-center text-sm">
          <Link to="/" className="text-primary font-semibold hover:underline">
            Back to home
          </Link>
        </p>
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
