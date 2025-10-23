import {
  Globe,
  Target,
  Users,
  ArrowRight,
  CheckCircle,
  Building,
  FileText,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const AboutInitiative = () => {
  const keyElements = [
    {
      title: "Common Core Set of Economic Activities",
      description:
        "Identifying a common core set of taxonomy economic activities, particularly in EMDEs.",
      icon: <Target className="w-6 h-6 text-primary" />,
    },
    {
      title: "Technical Approaches for Alignment",
      description:
        "Developing common technical approaches for alignment with taxonomy principles including DNSH, MSS and ESG guidelines.",
      icon: <CheckCircle className="w-6 h-6 text-secondary" />,
    },
    {
      title: "Transition Finance Approaches",
      description:
        "Formulating common approaches to finance the transition through taxonomies.",
      icon: <ArrowRight className="w-6 h-6 text-accent" />,
    },
  ];

  const additionalAreas = [
    {
      title: "Inclusivity in Alignment Approaches",
      description:
        "Ensuring small and medium-sized enterprises (SMEs), women and vulnerable groups.",
      icon: <Users className="w-6 h-6 text-primary" />,
    },
    {
      title: "Verification and Assurance Mechanism",
      description:
        "Developing robust verification and assurance mechanisms for taxonomy alignment.",
      icon: <FileText className="w-6 h-6 text-secondary" />,
    },
  ];

  return (
    <div className="w-full bg-[#fafafa]">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full overflow-hidden bg-[#2a5942] pt-64">
        {/* Decorative Circles */}
        <div className="absolute top-[150px] right-[-200px] w-[777px] h-[803px] rounded-full opacity-10 bg-gradient-to-br from-white/5 to-transparent blur-sm" />
        <div className="absolute top-[40px] right-[-100px] w-[724px] h-[747px] rounded-full opacity-10 bg-gradient-to-br from-white/5 to-transparent blur-sm" />

        <div className="relative z-10 max-w-[1170px] mx-auto px-4 pb-20">
          <h1 className="text-[32px] font-semibold text-white leading-[120%] mb-4">
            About the Initiative
          </h1>
        </div>
      </section>

      {/* Initiative Description */}
      <section className="py-20">
        <div className="max-w-[1170px] mx-auto px-4">
          <div className="mb-12">
            <h2 className="text-[32px] font-semibold text-[#1b3629] leading-[120%] mb-6">
              Roadmap for Advancing Interoperability and Comparability of
              Sustainable Finance Taxonomies
            </h2>
            <div className="space-y-6">
              <p className="text-[16px] text-[#333] leading-[153%]">
                "Roadmap for Advancing Interoperability and Comparability of
                Sustainable Finance Taxonomies" (Taxonomy Roadmap Initiative)
                was launched by the Central Bank of Azerbaijan (CBAR),
                International Finance Corporation (IFC), Sustainable Banking and
                Finance Network (SBFN), the United Nations Development Programme
                (UNDP), and the International Platform on Sustainable Finance
                (IPSF) during Sustainable Finance Taxonomies event held in Baku,
                Azerbaijan during COP29.
              </p>

              <p className="text-[16px] text-[#333] leading-[153%]">
                The initiative aims to facilitate cross-border investment flows
                into sustainable activities, in line with Article 2.1 (c) of the
                Paris Agreement. The focus of this event is to showcase progress
                on the Taxonomy Roadmap, driven by joint collaboration,
                coordination and communication. Since the launch, the initiative
                has expanded its partnership from the founding partners to 12
                global and public partners. Notably, the Brazil Ministry of
                Finance, representing the Presidency of COP30, joined the
                initiative to further advance the implementation of the
                initiative along the Road of Baku to Belém.
              </p>

              <div className="bg-[#e6efe9] p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-[#2a5942] leading-[130%] mb-4">
                  Paris Agreement Article 2.1(c)
                </h3>
                <blockquote className="text-[#333] italic border-l-4 border-[#3dac5c] pl-4">
                  "Making finance flows consistent with a pathway towards low
                  greenhouse gas emissions and climate-resilient development."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Elements Section */}
      <section className="py-20">
        <div className="max-w-[1170px] mx-auto px-4">
          <div className="mb-10">
            <h2 className="text-[32px] font-semibold text-[#1b3629] leading-[120%] mb-4">
              Key Elements of the Taxonomy Roadmap
            </h2>
            <p className="text-[16px] text-[#333] leading-[153%] max-w-3xl">
              The Roadmap focuses on key elements to facilitate interoperability
              and includes actionable steps designed to enhance interoperability
              and comparability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {keyElements.map((element, index) => (
              <div key={index} className="bg-white border border-[#d9d9d9] rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  {element.icon}
                  <h3 className="text-lg font-semibold text-[#2a5942] leading-[130%]">{element.title}</h3>
                </div>
                <p className="text-[16px] text-[#333] leading-[153%]">
                  {element.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Areas Section */}
      <section className="py-20 bg-white">
        <div className="max-w-[1170px] mx-auto px-4">
          <div className="mb-10">
            <h2 className="text-[32px] font-semibold text-[#1b3629] leading-[120%] mb-4">
              Additional Areas for Greater Alignment
            </h2>
            <p className="text-[16px] text-[#333] leading-[153%]">
              Areas for even greater alignment that may also be explored
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {additionalAreas.map((area, index) => (
              <div key={index} className="bg-white border border-[#d9d9d9] rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  {area.icon}
                  <h3 className="text-lg font-semibold text-[#2a5942] leading-[130%]">{area.title}</h3>
                </div>
                <p className="text-[16px] text-[#333] leading-[153%]">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Initiative Activities Section */}
      <section className="py-20">
        <div className="max-w-[1170px] mx-auto px-4">
          <div className="mb-10">
            <h2 className="text-[32px] font-semibold text-[#1b3629] leading-[120%] mb-4">
              Initiative Activities and Engagement
            </h2>
          </div>

          <div className="bg-white border border-[#d9d9d9] rounded-lg p-8">
            <p className="text-[16px] text-[#333] leading-[153%] mb-6">
              The initiative partners have engaged in high-level discussions and
              roundtables sharing the insights of sustainable finance taxonomies
              and interoperability at major forums such as:
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center gap-3 p-4 bg-[#e6efe9] rounded-lg">
                <Building className="w-6 h-6 text-[#2a5942]" />
                <span className="font-medium text-[#1e1e1e]">
                  G20 Sustainable Finance Working Group meetings
                </span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#e6efe9] rounded-lg">
                <Globe className="w-6 h-6 text-[#2a5942]" />
                <span className="font-medium text-[#1e1e1e]">
                  BRICS Taxonomy Working Group meeting
                </span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#e6efe9] rounded-lg">
                <Users className="w-6 h-6 text-[#2a5942]" />
                <span className="font-medium text-[#1e1e1e]">
                  IPSF Sherpa Meeting
                </span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#e6efe9] rounded-lg">
                <Target className="w-6 h-6 text-[#2a5942]" />
                <span className="font-medium text-[#1e1e1e]">
                  Hamburg Sustainability Conference 2025
                </span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#e6efe9] rounded-lg">
                <FileText className="w-6 h-6 text-[#2a5942]" />
                <span className="font-medium text-[#1e1e1e]">
                  UN Financing for Development Conference (FfD4)
                </span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#e6efe9] rounded-lg">
                <Globe className="w-6 h-6 text-[#2a5942]" />
                <span className="font-medium text-[#1e1e1e]">
                  COP30 Event Programme (by Rustam)
                </span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[#e6efe9] rounded-lg">
                <Users className="w-6 h-6 text-[#2a5942]" />
                <span className="font-medium text-[#1e1e1e]">
                  COP30 Activation Group (by Rustam)
                </span>
              </div>
            </div>

            <p className="text-[16px] text-[#333] leading-[153%]">
              The initiative partners have been developing flagship tools and
              deliverables to support the implementation of the Taxonomy Roadmap
              and advance global sustainable finance taxonomy interoperability.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutInitiative;
