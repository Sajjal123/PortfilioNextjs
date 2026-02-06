"use client";

import { portfolioItems } from "@/data/portfolio";
import { useParams } from "next/navigation";
import ItcBannerSection from "@/components/ProjectsWeb/ITC/banner";
import AboutItc from "@/components/ProjectsWeb/ITC/about";
import FeatureSection from "@/components/ProjectsWeb/ITC/features";
import ProcessFlow from "@/components/ProjectsWeb/ITC/processflow";
import ProblemSolution from "@/components/ProjectsWeb/ITC/problemsolution";
import Responsive from "@/components/ProjectsWeb/ITC/responsive";
import DreamProject from "@/components/ProjectsWeb/ITC/dreamproject";
import TheResult from "@/components/ProjectsWeb/ITC/result";
import TryghelafBannerSection from "@/components/ProjectsWeb/Tryghelaf/tryghelafbanner";
import TryghelafAboutUs from "@/components/ProjectsWeb/Tryghelaf/tryghelafabout";
import Tryghelafproblem from "@/components/ProjectsWeb/Tryghelaf/tryghelafproblem";
import TryghelafSolution from "@/components/ProjectsWeb/Tryghelaf/tryghelafsolution";
import TryghelafFeatures from "@/components/ProjectsWeb/Tryghelaf/tryghelaffeatures";
import Tryghelafprocessflow from "@/components/ProjectsWeb/Tryghelaf/tryghelafprocessflow";
import TryghelafResult from "@/components/ProjectsWeb/Tryghelaf/tryghelafresult";
import TryghelafResponsive from "@/components/ProjectsWeb/Tryghelaf/tryghelafresponsive";
import TryghelafDreamProject from "@/components/ProjectsWeb/Tryghelaf/tryghelafdreamproject";
import KdBanner from "@/components/ProjectsWeb/KitchenDesign/kdbanner";
import kdProblemSolution from "@/components/ProjectsWeb/KitchenDesign/kdproblem";
import kdFeatureSection from "@/components/ProjectsWeb/KitchenDesign/kdfeatures";
import kdProcessFlow from "@/components/ProjectsWeb/KitchenDesign/kdprocessflow";

// Component mapping
const componentMap: Record<string, React.ComponentType<any>> = {
  banner: ItcBannerSection,
  about: AboutItc,
  problemsolution: ProblemSolution,
  features: FeatureSection,
  processflow: ProcessFlow,
  result: TheResult,
  responsive: Responsive,
  dreamproject: DreamProject,
  tryghelafbanner: TryghelafBannerSection,
  tryghelafabout: TryghelafAboutUs,
  tryghelafproblem: Tryghelafproblem,
  tryghelafsolution: TryghelafSolution,
  tryghelaffeatures: TryghelafFeatures,
  tryghelafprocessflow: Tryghelafprocessflow,
  tryghelafresult: TryghelafResult,
  tryghelafresponsive: TryghelafResponsive,
  tryghelafdreamproject: TryghelafDreamProject,

  kdbanner: KdBanner,
  kdproblem: kdProblemSolution,
  kdfeatures: kdFeatureSection,
  kdprocessflow: kdProcessFlow,
};

export default function ProjectPage() {
  const params = useParams();
  const { categorySlug, slug } = params as { categorySlug: string; slug: string };

  const project = portfolioItems.find(
    (p) => p.slug === slug && p.categorySlug === categorySlug
  );

  if (!project) {
    return (
      <div className="px-6 py-24 text-center">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <p className="text-gray-600">Sorry, this project does not exist.</p>
      </div>
    );
  }

  return (
    <>
      {project.sections.map((section, index) => {
  const Component = componentMap[section.component];

  console.log("SECTION:", section.component);
  console.log("COMPONENT:", Component);

  if (!Component) return null;

  return <Component key={index} {...section} />;
})}
      {/* {project.sections.map((section, index) => {
  const Component = componentMap[section.component];
  if (!Component) {
    console.warn(`Component not found for key: ${section.component}`);
    return null;
  }
  return <Component key={index} {...section} />;
})} */}

    </>
  );
}