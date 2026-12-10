import React from 'react';
import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { Reveal, SectionHeading } from '@/components/motion/MotionPrimitives';
import TiltCard from '@/components/motion/TiltCard';
import { profile } from '@/data/profile';

const EducationSection = () => {
  const { education } = profile;

  return (
    <section
      id="education"
      className="relative border-t border-white/10 bg-[#080B08] py-24 sm:py-28"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="Foundation"
          subtitle="Undergraduate specialization in Computer Science and Artificial Intelligence."
        />

        <Reveal className="mx-auto max-w-4xl">
          <TiltCard maxTilt={4}>
            <article className="grid-card relative overflow-hidden p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full bg-[#B4F72E]/10 blur-3xl"
              />

              <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#B4F72E]/35 bg-[#B4F72E]/10 text-[#B4F72E]">
                    <GraduationCap className="h-6 w-6" />
                  </div>

                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#B4F72E]">
                      {education.school}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-bold text-zinc-50 sm:text-2xl">
                      {education.institution}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-zinc-200 sm:text-base">
                      {education.degree}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-2 sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B4F72E]/35 bg-[#B4F72E]/10 px-3.5 py-1 font-mono text-xs font-medium text-[#B4F72E]">
                    <Calendar className="h-3.5 w-3.5" />
                    {education.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                    {education.location}
                  </span>
                </div>
              </div>

              <div className="relative z-10 mt-7 border-t border-white/10 pt-6">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  <BookOpen className="h-3.5 w-3.5 text-[#B4F72E]" />
                  Core Computer Science &amp; AI Coursework
                </div>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <span key={course} className="tech-pill">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
};

export default EducationSection;
