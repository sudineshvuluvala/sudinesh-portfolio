import profile from '../data/profile.js';
import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import Experience from '../components/Experience.jsx';

export default function ExperiencePage() {
  usePageMeta({
    title: `Experience | ${profile.name}`,
    description: profile.pageHeaders.experience.subtitle,
    path: '/experience',
  });

  return (
    <>
      <PageHeader {...profile.pageHeaders.experience} />
      <Experience />
    </>
  );
}
