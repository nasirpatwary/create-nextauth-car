import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TextEffect } from "@/src/components/ui/text-effect";
import { AnimatedGroup } from "@/src/components/ui/animated-group";
import Container from "./shared/Container";
import IntegrationsSection from "./integrations-5";

const transitionVariants = {
  item: {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        type: "spring",
        bounce: 0.3,
        duration: 1.5,
      },
    },
  },
};

export default function Hero() {
  return (
    <>
      <section id="home" className="overflow-hidden flex flex-col items-center justify-center lg:h-screen">
        <AnimatedGroup variants={transitionVariants as any} className="mb-6">
          <Link
            href="#link"
            className="hover:bg-background dark:hover:border-t-border bg-muted group mx-auto flex w-fit items-center gap-4 rounded-full border p-1 pl-4 shadow-md shadow-zinc-950/5 transition-colors duration-300 dark:border-t-white/5 dark:shadow-zinc-950"
          >
            <span className="text-foreground text-sm">
              Introducing Support for AI Models
            </span>
            <span className="dark:border-background block h-4 w-0.5 border-l bg-white dark:bg-zinc-700"></span>

            <div className="bg-background group-hover:bg-muted size-6 overflow-hidden rounded-full duration-500">
              <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                <span className="flex size-6">
                  <ArrowRight className="m-auto size-3" />
                </span>
                <span className="flex size-6">
                  <ArrowRight className="m-auto size-3" />
                </span>
              </div>
            </div>
          </Link>
        </AnimatedGroup>
        <Container className="flex flex-col lg:flex-row lg:items-center">
          <div>
            <div>
              <TextEffect
                preset="fade-in-blur"
                speedSegment={0.3}
                as="h1"
                className="text-4xl font-bold max-w-[16ch] md:text-7xl mt-12 lg:mt-16 xl:text-[5.25rem]"
              >
                Modern Solutions for Customer Engagement
              </TextEffect>
              <TextEffect
                per="line"
                preset="fade-in-blur"
                speedSegment={0.3}
                delay={0.5}
                as="p"
                className="mt-8 max-w-[66ch] text-balance text-lg"
              >
                Highly customizable components for building modern websites and
                applications that look and feel the way you mean it.
              </TextEffect>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <IntegrationsSection />
          </div>
        </Container>
      </section>
    </>
  );
}
