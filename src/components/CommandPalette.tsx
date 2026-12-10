import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Copy,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import ProjectDetailDialog from '@/components/ProjectDetailDialog';
import { navItems, profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { Project } from '@/types/project';
import { useToast } from '@/hooks/use-toast';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CommandPalette = ({ open, onOpenChange }: CommandPaletteProps) => {
  const { toast } = useToast();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  const navigateToSection = (id: string) => {
    onOpenChange(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openProjectDetail = (project: Project) => {
    onOpenChange(false);
    setSelectedProject(project);
  };

  const copyEmail = async () => {
    onOpenChange(false);
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      toast({
        title: 'Email copied',
        description: `${profile.contact.email} copied to clipboard.`,
      });
    } catch {
      toast({
        title: 'Contact Email',
        description: profile.contact.email,
      });
    }
  };

  return (
    <>
      <CommandDialog open={open} onOpenChange={onOpenChange}>
        <div className="border-white/10 bg-[#0A0E0A] text-zinc-100">
          <CommandInput
            placeholder="Jump to a section, project, or contact action..."
            className="text-zinc-100 placeholder:text-zinc-500"
          />
          <CommandList className="max-h-[360px] bg-[#0A0E0A]">
            <CommandEmpty className="py-6 text-center text-sm text-zinc-400">
              No matching section or project found.
            </CommandEmpty>

            <CommandGroup heading="Sections">
              {navItems.map((item) => (
                <CommandItem
                  key={item.id}
                  value={`section ${item.label}`}
                  onSelect={() => navigateToSection(item.id)}
                  className="cursor-pointer text-zinc-200 data-[selected=true]:bg-[#B4F72E]/15 data-[selected=true]:text-[#B4F72E]"
                >
                  <Compass className="mr-2 h-4 w-4 text-[#B4F72E]" />
                  <span>{item.label}</span>
                  <CommandShortcut className="font-mono text-[10px]">
                    #{item.id}
                  </CommandShortcut>
                </CommandItem>
              ))}
              <CommandItem
                value="section education"
                onSelect={() => navigateToSection('education')}
                className="cursor-pointer text-zinc-200 data-[selected=true]:bg-[#B4F72E]/15 data-[selected=true]:text-[#B4F72E]"
              >
                <Compass className="mr-2 h-4 w-4 text-[#B4F72E]" />
                <span>Education</span>
                <CommandShortcut className="font-mono text-[10px]">
                  #education
                </CommandShortcut>
              </CommandItem>
            </CommandGroup>

            <CommandSeparator className="bg-white/10" />

            <CommandGroup heading="Featured & Engineering Projects">
              {projects.slice(0, 10).map((project) => (
                <CommandItem
                  key={project.id}
                  value={`project ${project.title} ${project.technologies.join(' ')}`}
                  onSelect={() => openProjectDetail(project)}
                  className="cursor-pointer text-zinc-200 data-[selected=true]:bg-[#B4F72E]/15 data-[selected=true]:text-[#B4F72E]"
                >
                  <FolderGit2 className="mr-2 h-4 w-4 text-[#B4F72E]" />
                  <span className="truncate">{project.title}</span>
                  <CommandShortcut className="font-mono text-[10px]">
                    {project.featured ? 'Featured' : project.year}
                  </CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandSeparator className="bg-white/10" />

            <CommandGroup heading="Contact & Profiles">
              <CommandItem
                value="copy email sachin11jg"
                onSelect={copyEmail}
                className="cursor-pointer text-zinc-200 data-[selected=true]:bg-[#B4F72E]/15 data-[selected=true]:text-[#B4F72E]"
              >
                <Copy className="mr-2 h-4 w-4 text-[#B4F72E]" />
                <span>Copy Email ({profile.contact.email})</span>
              </CommandItem>
              <CommandItem
                value="github profile"
                onSelect={() => {
                  onOpenChange(false);
                  window.open(profile.contact.githubUrl, '_blank', 'noopener,noreferrer');
                }}
                className="cursor-pointer text-zinc-200 data-[selected=true]:bg-[#B4F72E]/15 data-[selected=true]:text-[#B4F72E]"
              >
                <Github className="mr-2 h-4 w-4 text-[#B4F72E]" />
                <span>Open GitHub</span>
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-70" />
              </CommandItem>
              <CommandItem
                value="linkedin profile"
                onSelect={() => {
                  onOpenChange(false);
                  window.open(profile.contact.linkedinUrl, '_blank', 'noopener,noreferrer');
                }}
                className="cursor-pointer text-zinc-200 data-[selected=true]:bg-[#B4F72E]/15 data-[selected=true]:text-[#B4F72E]"
              >
                <Linkedin className="mr-2 h-4 w-4 text-[#B4F72E]" />
                <span>Open LinkedIn</span>
                <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-70" />
              </CommandItem>
              <CommandItem
                value="email compose contact"
                onSelect={() => navigateToSection('contact')}
                className="cursor-pointer text-zinc-200 data-[selected=true]:bg-[#B4F72E]/15 data-[selected=true]:text-[#B4F72E]"
              >
                <Mail className="mr-2 h-4 w-4 text-[#B4F72E]" />
                <span>Go to Contact Form</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </div>
      </CommandDialog>

      <ProjectDetailDialog
        project={selectedProject}
        open={selectedProject !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) setSelectedProject(null);
        }}
        onSelectProject={setSelectedProject}
      />
    </>
  );
};

export default CommandPalette;
