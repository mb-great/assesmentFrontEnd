// components/herosection/HeroSection.js
import NextLink from "next/link";
import { ArrowRight as RightArrow } from "lucide-react";

function HeroSection() {
  const backgroundStyle = {
    backgroundImage: "url(/hero-bg.png)"
  };

  return (
    <section className="relative pt-36 pb-0 bg-cover bg-center">
      {/* Hero Background */}
      <div 
        className="absolute inset-0 z-10 bg-cover bg-center bg-no-repeat"
        style={backgroundStyle}
      />
      
      {/* Main Content Container */}
      <div className="relative z-20 px-27">
        {/* Content Wrapper */}
        <div className="mx-auto w-full max-w-76.5">
          {/* Primary Hero Layout */}
          <div className="flex flex-col items-center gap-8">
            {/* Header Section */}
            <div className="flex flex-col gap-8">
              {/* Award Badges Container */}
              <div className="flex items-center justify-center gap-2.5">
                <img
                  src="/hero-producthunt.svg"
                  alt="Product Hunt Badge"
                  className="h-10"
                />
                <img
                  src="/hero-badge.svg"
                  alt="Hero Badge"
                  className="h-9.75"
                />
              </div>
              
              {/* Title and Description Block */}
              <div className="flex flex-col items-center gap-3 max-w-[43.69rem]">
                {/* Main Title */}
                <h1 className="text-center text-gray-900 text-[48.2px] font-light leading-none whitespace-nowrap">
                  Don&apos;t create a survey.
                  <br />
                  <span className="font-inter text-[56px] font-bold leading-[56px]">
                    Start a conversation
                  </span>
                </h1>
                
                {/* Subtitle Description */}
                <div className="text-center font-inter text-[1.7rem] font-normal leading-6 text-gray-500 whitespace-nowrap">
                  10x your insights with AI surveys and interviews
                </div>
              </div>
              
              {/* CTA Button Section */}
              <div className="flex flex-col items-center gap-2">
                <div className="relative flex flex-col items-center gap-2 cursor-default">
                  <NextLink
                    href="/get-started"
                    prefetch={false}
                    className="flex items-center justify-center gap-3.5 rounded-lg bg-gradient-to-r from-rose-400 to-indigo-400 px-4 py-2 text-base font-semibold leading-6 text-white transition-colors"
                  >
                    <div>Get Started Free</div>
                    <RightArrow />
                  </NextLink>
                  <div className="text-sm italic leading-relaxed text-gray-700">
                    No credit card required
                  </div>
                </div>
              </div>
            </div>
            
            {/* Featured Image Container */}
            <div className="h-80 w-[63.5rem] overflow-hidden">
              <img
                src="/image.png"
                loading="eager"
                sizes="100vw"
                alt="hero image"
                className="h-[48rem] w-[63.5rem]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;