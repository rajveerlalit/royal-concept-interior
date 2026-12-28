import { useEffect, useRef } from 'react';
import { ArrowDownRight, X } from 'lucide-react';
import type { PortfolioProject } from '../utils/contact';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onInquire: (project: PortfolioProject) => void;
}

export function ProjectModal({ project, onClose, onInquire }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="project-modal-title"
      className="m-auto w-[min(92vw,960px)] max-h-[90vh] overflow-y-auto rounded-sm border border-[var(--color-line)] bg-[var(--color-surface-elevated)] p-0 text-[var(--color-ink)] shadow-2xl"
    >
      {project && (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="bg-[var(--color-surface)] lg:col-span-7">
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full max-h-[380px] w-full object-cover lg:max-h-none"
            />
          </div>

          <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-ink-subtle)]">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">{project.year}</span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="-mr-2 -mt-2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-3">
                <h2
                  id="project-modal-title"
                  className="font-display text-[2rem] font-semibold leading-[1.08] text-[var(--color-ink)]"
                >
                  {project.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {project.description}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-4 border-y border-[var(--color-line)] py-4">
                <div>
                  <dt className="text-xs text-[var(--color-ink-subtle)]">Typical Area</dt>
                  <dd className="font-mono-num mt-0.5 text-sm font-medium text-[var(--color-ink)]">
                    {project.areaLabel}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-ink-subtle)]">Delivery Window</dt>
                  <dd className="font-mono-num mt-0.5 text-sm font-medium text-[var(--color-ink)]">
                    {project.durationLabel}
                  </dd>
                </div>
              </dl>

              <div className="space-y-2">
                <h3 className="text-xs font-medium text-[var(--color-ink-subtle)]">Signature Materials</h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink)]">
                  {project.materials.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onInquire(project)}
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[var(--color-walnut)] px-5 text-sm font-medium text-[var(--color-surface-elevated)] transition-colors hover:bg-[var(--color-brass-dark)]"
              >
                Inquire About Similar Space
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="h-10 w-full cursor-pointer text-xs font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
              >
                Back to Portfolio
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
