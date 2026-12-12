import PageHeader from '../components/PageHeader.jsx';
import Projects from '../components/Projects.jsx';
import profile from '../data/profile.js';

export default function ProjectsPage() {
  return (
    <>
      <PageHeader {...profile.pageHeaders.projects} />
      <Projects enableHorizontal />
    </>
  );
}
