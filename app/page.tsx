import { Hero } from "@/components/sections/Hero";
import { Couple } from "@/components/sections/Couple";
import { WeddingSchedule } from "@/components/sections/WeddingSchedule";
import { Gallery } from "@/components/sections/Gallery";
import { CountdownVenue } from "@/components/sections/CountdownVenue";
import { Closing } from "@/components/sections/Closing";
import { InvitationOpening } from "@/components/InvitationOpening";
import { weddingConfig } from "@/lib/wedding-config";

export default function Home() {
  return (
    <InvitationOpening>
      <main className="w-full">
        <Hero
          config={{
            eventTitle: weddingConfig.eventTitle,
            subtitle: weddingConfig.subtitle,
          }}
        />
        <Couple />
        <WeddingSchedule />
        <Gallery
          config={{
            galleryIntro: weddingConfig.galleryIntro,
          }}
        />
        <CountdownVenue
          config={{
            timeZone: weddingConfig.timeZone,
            weddingDateTime: weddingConfig.weddingDateTime,
            venue: weddingConfig.venue,
          }}
        />
        <Closing
          config={{
            closingMessage: weddingConfig.closingMessage,
            closingSignature: weddingConfig.closingSignature,
          }}
        />
      </main>
    </InvitationOpening>
  );
}
