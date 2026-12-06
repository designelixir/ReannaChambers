import Navigation from "../components/Navigation"
import '../globals.css';
import Footer from "../components/Footer";
import FadeInSection from "../components/FadeInSection";
import Image from "next/image";
import SocialLinks from "../components/SocialLinks";
import WelcomeMarquee from "../components/WelcomeMarquee";
import ClientList from "./ClientList";


export const metadata = {
    title: 'About | Reanna Chambers',
    description: 'Reanna Chambers is a Hawaii-based photographer, producer, and artist specializing in production, photography, and visual storytelling. Based in Honolulu, she brings a decade of experience in campaigns, art direction, and fine art installations.'
    }

export default function AboutPage(){
  return (
    <section style={{maxWidth: '100vw', overflowX: 'hidden'}}>
        <Navigation></Navigation>
        <div className="reanna-portrait-bg  flex-end-center">
          <div className="reanna-portrait fade-in"></div>
        </div>
        <FadeInSection>
          <div className="dark-section basic-padding">
            <div className=" split-section flex-start-start">
              <div className="left-60">
                  <p id="bioParagraph" className="white-text-glow bio-font" ><i>
                      Reanna Chambers is a photographer, producer, and artist from Los Angeles, California, based in Honolulu, Hawai‘i. Over the past decade she has grown to understand the many languages of creative production, art direction and film. Her experience includes producing campaigns, supporting creative teams, and assisting on art installations and large-scale murals. Reanna is passionate about bringing creative ideas to life through thoughtful production and visual storytelling, with Hawai&apos;i continuing to deepen her appreciation for place, culture, and the communities that inspire her.
                  </i></p>
                  <Image width={75} height={75} alt="Goodluckbuck Dice" src="/glowy-dice.svg" />
              </div>
              <div className="left-40 flex-center-center" id="socialIcons">
                  <SocialLinks></SocialLinks>
              </div>
            </div>
          </div>
        </FadeInSection>
        <div className="dark-section palace-italic" style={{overflow: 'hidden', maxWidth: '100vw'}}>
            <WelcomeMarquee items={[
              'Creative Direction',
              'Photography',
              'Producing',
              'Brand Consulting',
              'Assistant Camera',
              'Editing',
              'Art Installing',
              'Art Assist',
              'Event Coordination',
              'Set Design',
              'Campaign Development',
              'Prop Styling',
              'BTS/Content Capture',
              'Casting Support',
              'Styling',
              'Talent Management',
              'Scheduling',
              'Crew Hire',
              'Locations',
              'Permitting',
            ]} />
          </div>  
        <FadeInSection>
          <div className="basic-padding flex-start-start flex-wrap">
            <ClientList />
          </div>
        </FadeInSection>
        
          <FadeInSection>
            <div className="dark-section basic-padding">
              <h2 className="white-text italic white-text-glow" style={{marginBottom: '50px'}}> <i>Exhibitions</i> </h2>
              
              <div id="artExhibitionsList">
                  <p className="white-text-glow palace-regular italic"><i>2025-2026 | In The Southern Sun “Live From Waikiki” Wheatpaste Mural at the Hyatt | Waikiki, HI</i></p>
                  <p className="white-text-glow palace-regular italic"><i>January 2025 | Fiberworkshop “Your Paradise” at Kaimana Beach Hotel | Waikiki, HI</i></p>
                  <p className="white-text-glow palace-regular italic"><i>January 2024 | Fiberworkshop “A Core Memory” at Kaimana Beach Hotel | Waikiki, HI</i></p>
                  <p className="white-text-glow palace-regular italic"><i>June 2019 | Girl Group Show at Treehouse | Kaka'ako, HI</i></p>
                  <p className="white-text-glow palace-regular italic"><i>May 2019 | Analog Sunshine Recorders at Single Double | Chinatown, HI</i></p>
                  <p className="white-text-glow palace-regular italic"><i>January 2019 | Untitled group show at Morning Glass | Manoa, HI</i></p>
                  <p className="white-text-glow palace-regular italic"><i>December 2018 | Analog Sunshine Recorders at Aupuni Space | Kaka'ako, HI</i></p>
                  <p className="white-text-glow palace-regular italic"><i>October 2018 | Local Colors Gallery at Hawaiian Airlines | Honolulu, HI</i></p>
                  <p className="white-text-glow palace-regular italic"><i>July 2018 | Group show "Days Off." at Aupuni Space | Kaka'ako, HI</i></p>
                  <p className="white-text-glow palace-regular italic"><i>February 2018 | Untitled first solo show at Bethel Union | Chinatown, HI</i></p>
              </div>
            </div>
          </FadeInSection>
        <Footer dark={false}></Footer>
    </section>
  );
};


