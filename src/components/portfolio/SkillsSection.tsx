'use client'

import React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Skill } from '@/payload-types'
import {
  EmptyState,
  SectionHeader,
  ShowMoreCard,
  SkillIcon,
} from './PortfolioPrimitives'
import {
  getExpandMotionProps,
  resolveIconUrl,
  useExpandableList,
} from './portfolio-utils'

interface SkillsSectionProps {
  specificSkills: Skill[]
  maxSkills?: number | null
}

export function SkillsSection({ specificSkills, maxSkills }: SkillsSectionProps) {
  const skillList = useExpandableList(specificSkills, maxSkills)

  return (
    <section id="skills" className="border-b border-border">
      <div className="border-b border-border px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <SectionHeader
          index="03"
          eyebrow="Capabilities"
          title="Technical Stack & Craft"
          description="Technologies and tools used across architecture, frontend, backend, and cloud."
        />
      </div>

      {specificSkills.length === 0 ? (
        <EmptyState message="No specific skills added to the database yet." />
      ) : (
        <div
          data-gsap="skills-grid"
          className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6"
        >
          <AnimatePresence initial={false}>
            {skillList.visible.map((skill, index) => (
              <motion.div
                key={skill.id}
                data-gsap="skill-tile"
                {...getExpandMotionProps(index, skillList.limit)}
                className="group flex flex-col items-center justify-center gap-3 bg-card px-3 py-6 text-center transition-colors hover:bg-background"
              >
                {resolveIconUrl(skill.icon, skill.iconMedia) ||
                resolveIconUrl(skill.darkIcon, skill.darkIconMedia) ? (
                  <SkillIcon
                    icon={resolveIconUrl(skill.icon, skill.iconMedia)}
                    darkIcon={resolveIconUrl(skill.darkIcon, skill.darkIconMedia)}
                    alt={skill.name || ''}
                    className="size-14 object-contain transition-transform duration-300 group-hover:scale-110 sm:size-16"
                  />
                ) : (
                  <span className="grid size-14 place-items-center border border-border bg-panel font-mono text-sm font-semibold text-foreground sm:size-16">
                    {(skill.name || '').slice(0, 2).toUpperCase()}
                  </span>
                )}
                <span className="text-xs font-medium leading-tight text-foreground sm:text-sm">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
          <ShowMoreCard
            hasMore={skillList.hasMore}
            expanded={skillList.expanded}
            label="skills"
            onToggle={skillList.toggle}
            variant="skill"
          />
        </div>
      )}
    </section>
  )
}
