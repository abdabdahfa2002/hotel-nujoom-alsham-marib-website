import Header from '@/components/hotel/Header';
import DemoRibbon, { MobileActionBar } from '@/components/hotel/DemoRibbon';
import Hero from '@/components/hotel/Hero';
import Amenities from '@/components/hotel/Amenities';
import Rooms from '@/components/hotel/Rooms';
import BookingForm from '@/components/hotel/BookingForm';
import Reviews from '@/components/hotel/Reviews';
import Location from '@/components/hotel/Location';
import Faq from '@/components/hotel/Faq';
import Footer from '@/components/hotel/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-paper pb-[84px] md:pb-0">
      <a
        href="#rooms"
        className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-gold-500 focus:px-4 focus:py-2 focus:text-navy-950"
      >
        تخطَّ إلى الغرف والأجنحة
      </a>

      <DemoRibbon />
      <Header />

      <main>
        <Hero />
        <Amenities />
        <Rooms />
        <Reviews />
        <BookingForm />
        <Location />
        <Faq />
      </main>

      <Footer />
      <MobileActionBar />
    </div>
  );
}
