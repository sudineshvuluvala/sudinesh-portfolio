import profile from '../data/profile.js';
import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import Projects from '../components/Projects.jsx';

export default function ProjectsPage() {
  usePageMeta({
    title: `Projects | ${profile.name}`,
    description: profile.pageHeaders.projects.subtitle,
    path: '/projects',
  });

  return (
    <>
      <PageHeader {...profile.pageHeaders.projects} />
      <Projects />
    </>
  );
}
