import { useRef, useState } from "react";
import { BeforeAfter } from "./BeforeAfter";
import { Booking } from "./Booking";
import { FloatingUrgency } from "./FloatingUrgency";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Location } from "./Location";
import { Process } from "./Process";
import { Specialties } from "./Specialties";
import { Team } from "./Team";
import { Testimonials } from "./Testimonials";
import { TopBar } from "./TopBar";
import { TrustBar } from "./TrustBar";
import { type BookingRequest, scrollToBooking } from "./shared";

export function ClinicPage() {
  const [bookingRequest, setBookingRequest] = useState<BookingRequest | null>(null);
  const requestId = useRef(0);

  const requestBooking = (specialty?: string) => {
    requestId.current += 1;
    setBookingRequest({ key: requestId.current, specialty: specialty ?? null });
    scrollToBooking();
  };

  return (
    <>
      <TopBar />
      <Header onRequestBooking={requestBooking} />
      <main>
        <Hero onRequestBooking={requestBooking} />
        <TrustBar />
        <Specialties onRequestBooking={requestBooking} />
        <Booking request={bookingRequest} />
        <BeforeAfter onRequestBooking={requestBooking} />
        <Team />
        <Process />
        <Testimonials />
        <Location onRequestBooking={requestBooking} />
      </main>
      <Footer />
      <FloatingUrgency onRequestBooking={requestBooking} />
    </>
  );
}