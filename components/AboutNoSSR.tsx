"use client";

// Wrapper client-only para About.
// next/dynamic con ssr: false solo puede usarse en Client Components.
// page.tsx es Server Component, por eso el dynamic va acá.
import dynamic from "next/dynamic";

const About = dynamic(() => import("@/components/About"), { ssr: false });

export default About;
