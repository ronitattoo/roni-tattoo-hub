import roniLogo from "@/assets/roni-logo.png";

const Hero = () => {
  return (
    <section className="px-6 pt-28 pb-12 md:pt-36 md:pb-16">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        <div className="mb-6">
          <img 
            src={roniLogo} 
            alt="Roni Tattoo Artist Logo - Professional Tattoo Studio Erjon Lami" 
            className="w-32 md:w-40 h-auto filter brightness-0 invert opacity-80"
          />
        </div>

        <header>
          <h1 className="font-editorial text-5xl md:text-7xl lg:text-8xl font-normal leading-none text-foreground mb-5">
            Erjon Lami
          </h1>
          <p className="text-sm text-foreground mb-6">
            Roni Tattoo Artist
          </p>
          <div className="w-8 h-px bg-primary mx-auto mb-6" aria-hidden="true" />
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-2">
            Realistic Black & Grey Tattoos • Neo-Traditional Designs
          </p>
          <p className="text-xs md:text-sm text-muted-foreground">
            Piraeus, Greece
          </p>
        </header>
      </div>
    </section>
  );
};

export default Hero;
