import { FiFastForward } from "react-icons/fi";
import Button from "../ui/button";

const HeroSection = () => {
  return (
    <section id="hero-section" className="container mx-auto min-h-screen relative pt-24">
      <div className="flex items-center justify-between">
        <img 
        src="/images/basketball.svg" 
        width={432} 
        height={423} 
        alt="image sporton"
        className="grayscale absolute top-0 left-10"
      />
        <div className="ml-50 w-1/2">
          <div className="text-primary italic">
            Friday Sale,50%
          </div>

          <h1 className="font-extrabold text-[70px] italic bg-gradient-to-b leading-tight from-black to-[#979797] bg-clip-text text-transparent">
            WEAR YOUR
            <br />
            TOP-QUALITY
            <br />
            SPORTWEAR
          </h1>

          <p className="w-3/4 mt-10 leading-loose">
            Engineered for endurance and designed for speed. Experience gear that moves as fast as you do. Premium fabrics. Unmatched comfort. Limitless motion.
          </p>

          <div className="flex gap-5 mt-14">
            <Button className="shadow-md">
              Explore More <FiFastForward />
            </Button>

            <Button className="shadow-md" variant="ghost">
              Watch Video {""}
              <img
                src="/images/play-video.svg"
                alt="icon playvideo"
                width={29}
                height={29}
              />
            </Button>
          </div>
        </div>

        <img
          src="/images/hero.svg"
          width={500}
          height={500}
          alt="image sporton hero"
          className="absolute right-[150px] top-1/2 -translate-y-1/2"
        />
      </div>
      <img src="/images/ornament-hero.svg" 
      width={200} 
      height={200} 
      alt="images sporton"
      className="absolute right-[-0px] top-1/2 -translate-y-1/2"
      />
    </section>
  );
};

export default HeroSection;