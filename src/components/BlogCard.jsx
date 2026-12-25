import profile from "../assets/profile.jpg";

function BlogCard({ image, category, title, description, date, onClick }) {
  return (
    <article className="flex flex-col gap-3">
      <img src={image} alt={title} className="h-56 w-full rounded-2xl object-cover md:h-80" />
      <span className="w-fit rounded-full bg-[#d7f2e9] px-3 py-1 text-sm text-[#12b279]">
        {category}
      </span>
      <h3 className="line-clamp-2 text-xl font-semibold">
  <button onClick={onClick} className="cursor-pointer text-left hover:underline">
    {title}
  </button>
      </h3>
      <p className="line-clamp-2 text-sm text-[#75716b]">{description}</p>
      <div className="flex items-center gap-2 text-sm">
        <img src={profile} alt="" className="size-6 rounded-full object-cover" />
        <span>Sorawit Mahamadaree</span>
        <span className="border-l border-[#dad6d1] pl-3 text-[#75716b]">{date}</span>
      </div>
    </article>
  );
}

export default BlogCard;