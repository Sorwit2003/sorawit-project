import profile from "../assets/profile.jpg"

const author = {
    name: "Sorawit Mahamadaree.", 
    bio: "I am a Developer Student and Content Creator.",
    image: profile,
  };
  
  function HeroSection() {
    return (
      <section className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-4 py-10 lg:flex-row lg:gap-14 lg:py-14">
        <div className="text-center lg:flex-1 lg:text-right">
          <h1 className="text-4xl font-semibold leading-tight lg:text-[52px]">
            Stay Sharp <br className="hidden lg:block" />
            Create Next <br />

          </h1>
          <p className="mt-6 font-medium text-[#75716b]">
            Discover a World of Knowledge at Your Fingertips. Your Daily Dose of Inspiration and Information.
          </p>
        </div>
  
        <img
          src={author.image}
          alt={author.name}
          className="aspect-[3/4] w-full rounded-2xl object-cover lg:w-[386px]"
        />
  
        <div className="w-full lg:flex-1">
          <p className="text-xs text-[#75716b]">-Author</p>
          <h2 className="text-2xl font-semibold text-[#43403b]">{author.name}</h2>
          <p className="mt-3 font-medium text-[#75716b]">{author.bio}</p>
        </div>
      </section>
    );
  }
  
  export default HeroSection;