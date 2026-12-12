import PageHeader from '../components/PageHeader.jsx';
import Certifications from '../components/Certifications.jsx';
import profile from '../data/profile.js';
export default function CertificationsPage() { return <><PageHeader {...profile.pageHeaders.certifications} /><Certifications /></>; }