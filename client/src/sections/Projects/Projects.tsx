import { ArrowUpRight, Github, ChevronDown, ChevronUp, Figma } from 'lucide-react';
import { projects } from '../../data/projects';
const featuredTitles = ['Yompi', 'Puffin Pal', 'Barista Bee Coffee School', 'Ivy Reign', 'Shangrila Trade Concern','Backy', 'KhataKitab','Basketboard', 'Himalayan Sip', 'Adhi Global', 'BondBrokerage'];
const orderedProjects = [
  ...featuredTitles.flatMap(title => projects.filter(project => project.title === title)),
  ...projects.filter(project => !featuredTitles.includes(project.title)),
];

interface ProjectsProps {
  expanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
}

export default function Projects({ expanded, onExpandedChange }: ProjectsProps) {
  const visibleProjects = expanded ? orderedProjects : orderedProjects.slice(0, 3);
  const toggleProjects = () => {
    const willExpand = !expanded;
    onExpandedChange(willExpand);

    if (willExpand && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.setTimeout(() => {
        window.scrollBy({ top: 150, behavior: 'auto' });
      }, 180);
    }
  };

  return (
    <section id="projects" className="work-section pb-[38px]">
      <div className="section-heading flex items-baseline justify-between gap-[16px] [border-top:1px_solid_var(--line)] [padding:25px_0_28px]"><h2>Projects</h2><span className="eyebrow text-[12px] tracking-[.06em] font-medium text-ink">DESIGN & DEVELOPMENT / 01-{String(visibleProjects.length).padStart(2, '0')}</span></div>
      <div className="project-grid grid grid-cols-[minmax(0,_1fr)]" id="project-list">{orderedProjects.map((project, index) => {
        const visible = index < 3 || expanded;
        return (
          <div
            className="project-reveal grid grid-rows-[0fr] opacity-[0] invisible mt-[0] [transition:grid-template-rows_.35s_ease,_opacity_.25s_ease,_margin-top_.35s_ease,_visibility_0s_.35s]"
            key={project.title}
            data-visible={visible}
            aria-hidden={!visible}
            inert={!visible}
          >
          <article className="project">
            <div className="project-title-row flex items-center justify-between gap-[12px]">
              <h3><a href={project.demo || project.github} target="_blank" rel="noreferrer">{project.title} <ArrowUpRight size={15} /></a></h3>
              <div className="flex items-center gap-[4px] shrink-0">
                {project.github && (
                  <a className="source-link text-muted w-[30px] h-[30px] grid place-items-center" href={project.github} target="_blank" rel="noreferrer" aria-label={project.title + ' source on GitHub'}>
                    <Github size={16} />
                  </a>
                )}
                {(project.figma || project.tags.includes('Figma')) && (
                  <a className="source-link text-muted w-[30px] h-[30px] grid place-items-center" href={project.figma || project.demo} target="_blank" rel="noreferrer" aria-label={project.title + ' design on Figma'}>
                    <Figma size={16} />
                  </a>
                )}
              </div>
            </div>
            <p className="project-description text-[14px] leading-[1.65] text-ink mt-[5px]">{project.desc}</p>
            <ul className="project-tags flex flex-wrap gap-[5px_12px] list-none p-0 [margin:13px_0_0] text-[12px] text-ink" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          </article>
          </div>
        );
      })}</div>
      <button
        className="projects-more flex items-center gap-[6px] [margin:24px_auto_0] [padding:5px_12px] [border:1px_solid_var(--line)] rounded-[20px] bg-transparent text-ink text-[14px]"
        type="button"
        aria-expanded={expanded}
        aria-controls="project-list"
        onClick={toggleProjects}
      >
        {expanded ? 'Less' : 'More'}
        {expanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
      </button>
    </section>
  );
}
