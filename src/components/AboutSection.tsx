import React from 'react';
import { Cpu, GraduationCap, Layers, MapPin, Server } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/motion/MotionPrimitives';
import TiltCard from '@/components/motion/TiltCard';
import { profile } from '@/data/profile';

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#050705] py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="01 // About Me"
          title="Building"
          highlight="intelligent"
          outlined="software"
          subtitle="Computer Science and Artificial Intelligence undergraduate combining ML engineering with dependable Python backends."
        />

        {/* Sophisticated Editorial Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <TiltCard maxTilt={3.5} className="h-full">
              <article className="grid-card flex h-full flex-col justify-between p-6 sm:p-8">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#B4F72E]">
                    Professional Introduction
                  </span>
                  <p className="mt-4 text-base leading-relaxed text-zinc-200 sm:text-lg">
                    {profile.summary}
                  </p>
                  <blockquote className="mt-6 rounded-xl border border-white/10 bg-[#050705]/90 p-4 text-sm italic leading-relaxed text-zinc-300">
                    “{profile.statement}”
                  </blockquote>
                </div>

                <div className="mt-8 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
                  <div className="flex items-start gap-2.5">
                    <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#B4F72E]" />
                    <div>
                      <p className="text-xs font-semibold text-zinc-100">
                        AI / ML Systems
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">
                        LLMs, RAG, NLP &amp; ML pipelines
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Server className="mt-0.5 h-4 w-4 shrink-0 text-[#B4F72E]" />
                    <div>
                      <p className="text-xs font-semibold text-zinc-100">
                        Backend Engineering
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">
                        Django DRF, FastAPI &amp; PostgreSQL
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#B4F72E]" />
                    <div>
                      <p className="text-xs font-semibold text-zinc-100">
                        Software Craft
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">
                        React, TypeScript &amp; React Native
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </TiltCard>
          </Reveal>

          <div className="grid gap-5 lg:col-span-5">
            <Reveal delay={0.06}>
              <TiltCard maxTilt={4}>
                <article className="grid-card-hover p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B4F72E]/35 bg-[#B4F72E]/10 text-[#B4F72E]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[#B4F72E]/30 bg-[#B4F72E]/10 px-3 py-0.5 font-mono text-[11px] text-[#B4F72E]">
                      Class of {profile.education.graduationYear}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {profile.education.school}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-zinc-50">
                    {profile.education.institution}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-300">
                    {profile.education.degree}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-[#B4F72E]" />
                    {profile.education.location} • {profile.education.period}
                  </p>
                </article>
              </TiltCard>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="grid-card p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-[#B4F72E]">
                  Core Engineering Interests
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    'Adaptive LLM Routing',
                    'Retrieval-Augmented Generation',
                    'REST API Architecture',
                    'PostgreSQL Reliability',
                    'Applied Bioinformatics ML',
                    'Cross-Platform Apps',
                  ].map((interest) => (
                    <span key={interest} className="tech-pill">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
