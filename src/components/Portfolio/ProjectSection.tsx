"use client";
interface Props {
  type: string;
  title?: string;
  content?: string;
  theme?: "light" | "dark" | "brand";
}

export default function ProjectSection({
  type,
  title,
  content,
  theme = "light",
}: Props) {
  const themeClasses = {
    light: "bg-white text-black",
    dark: "bg-black text-white",
    brand: "bg-[#2EAFE4] text-white",
  };

  return (
    <section className={`${themeClasses[theme]} px-6 py-24`}>
      <div className="max-w-5xl mx-auto">
        {type === "banner" ? (
          <h1 className="text-5xl font-extrabold">{title || "Project Overview"}</h1>
        ) : (
          <>
            <h2 className="text-3xl font-bold mb-4">{title}</h2>
            <p className="text-lg leading-relaxed">{content}</p>
          </>
        )}
      </div>
    </section>
  );
}
