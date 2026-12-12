import PageHeader from '../components/PageHeader.jsx';
import Contact from '../components/Contact.jsx';
import profile from '../data/profile.js';
export default function ContactPage() { return <><PageHeader {...profile.pageHeaders.contact} /><Contact /></>; }