import BlogLink from "@/components/BlogLink";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import TechStack from "@/components/TechStack";

// session 5
export default function Home() {
  return (
    <main className="text-white w-full bg-linear-to-br from-[#020617] via-[#020617] to-[#0f172a] -mt-13">
      <Hero />

      {/* session 6 */}
      <Stats />
      {/* end of session 6 */}

      {/* section 7 */}
      <Services />
      <BlogLink />
      {/* end of section 7 */}

      {/* session 8 */}
      <TechStack />
      {/* end of session 8 */}
    </main>
  );
}
// end of session 5
