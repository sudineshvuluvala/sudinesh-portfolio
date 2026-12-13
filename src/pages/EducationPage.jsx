import profile from '../data/profile.js';
import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import Education from '../components/Education.jsx';

export default function EducationPage() {
  usePageMeta({
    title: `Education | ${profile.name}`,
    description: profile.pageHeaders.education.subtitle,
    path: '/education',
  });

  return (
    <>
      <PageHeader {...profile.pageHeaders.education} />
      <Education />
    </>
  );
}
