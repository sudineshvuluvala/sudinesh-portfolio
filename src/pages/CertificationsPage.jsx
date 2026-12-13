import profile from '../data/profile.js';
import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import Certifications from '../components/Certifications.jsx';

export default function CertificationsPage() {
  usePageMeta({
    title: `Certifications | ${profile.name}`,
    description: profile.pageHeaders.certifications.subtitle,
    path: '/certifications',
  });

  return (
    <>
      <PageHeader {...profile.pageHeaders.certifications} />
      <Certifications />
    </>
  );
}
