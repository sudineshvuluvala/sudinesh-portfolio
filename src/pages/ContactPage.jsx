import profile from '../data/profile.js';
import usePageMeta from '../hooks/usePageMeta.js';
import PageHeader from '../components/PageHeader.jsx';
import Contact from '../components/Contact.jsx';

export default function ContactPage() {
  usePageMeta({
    title: `Contact | ${profile.name}`,
    description: profile.pageHeaders.contact.subtitle,
    path: '/contact',
  });

  return (
    <>
      <PageHeader {...profile.pageHeaders.contact} />
      <Contact />
    </>
  );
}
