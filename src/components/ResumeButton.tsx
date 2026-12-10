import React, { useState } from 'react';
import { Download, Eye, ExternalLink, FileText, Mail } from 'lucide-react';
import { Button, ButtonProps } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { profile } from '@/data/profile';

interface ResumeButtonProps {
  variant?: ButtonProps['variant'];
  size?: ButtonProps['size'];
  className?: string;
  label?: string;
}

const ResumeButton = ({
  variant = 'outline',
  size = 'lg',
  className = '',
  label = 'Download Resume',
}: ResumeButtonProps) => {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant={variant}
        size={size}
        onClick={() => setDialogOpen(true)}
        className={className}
      >
        {profile.resume.available ? (
          <Eye className="h-4 w-4" />
        ) : (
          <Download className="h-4 w-4" />
        )}
        {label}
      </Button>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="border-white/15 bg-[#0A0E0A] text-zinc-100 sm:max-w-2xl">
          <DialogHeader>
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-[#B4F72E]/35 bg-[#B4F72E]/10 text-[#B4F72E]">
              <FileText className="h-5 w-5" />
            </div>
            <DialogTitle className="text-zinc-50">
              {profile.resume.available
                ? `Resume Preview — ${profile.name}`
                : 'Resume PDF Configuration'}
            </DialogTitle>
            <DialogDescription className="text-zinc-400">
              {profile.resume.available
                ? `Preview or download ${profile.resume.fileName}.`
                : 'The updated local resume PDF has not been attached to this build yet.'}
            </DialogDescription>
          </DialogHeader>

          {profile.resume.available ? (
            <div className="space-y-4">
              <div className="h-[380px] overflow-hidden rounded-xl border border-white/10 bg-[#050705]">
                <iframe
                  title={`${profile.name} Resume Preview`}
                  src={profile.resume.url}
                  className="h-full w-full"
                />
              </div>

              <div className="flex flex-wrap justify-end gap-3">
                <Button
                  asChild
                  variant="outline"
                  className="border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10"
                >
                  <a
                    href={profile.resume.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open in New Tab
                  </a>
                </Button>
                <Button
                  asChild
                  className="bg-[#B4F72E] font-semibold text-[#050705] hover:bg-[#c6ff4d]"
                >
                  <a
                    href={profile.resume.url}
                    download={profile.resume.fileName}
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-3 rounded-xl border border-white/10 bg-[#050705] p-4 text-xs text-zinc-300">
                <p className="font-medium text-zinc-200">For site owner setup:</p>
                <p className="leading-relaxed text-zinc-400">
                  Place your verified resume PDF at{' '}
                  <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-[#B4F72E]">
                    public{profile.resume.url}
                  </code>{' '}
                  and set{' '}
                  <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-[#B4F72E]">
                    profile.resume.available = true
                  </code>{' '}
                  in <code className="font-mono text-zinc-300">src/data/profile.ts</code> to enable inline preview and one-click PDF download.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  asChild
                  className="flex-1 bg-[#B4F72E] font-semibold text-[#050705] hover:bg-[#c6ff4d]"
                >
                  <a
                    href={`mailto:${profile.contact.email}?subject=${encodeURIComponent(
                      'Resume Request — Kishore Sachin J G'
                    )}`}
                  >
                    <Mail className="h-4 w-4" />
                    Request via Email
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10"
                >
                  <a
                    href={profile.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ResumeButton;
