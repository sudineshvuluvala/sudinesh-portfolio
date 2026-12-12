import PageHeader from '../components/PageHeader.jsx';
import Experience from '../components/Experience.jsx';
import profile from '../data/profile.js';
export default function ExperiencePage() { return <><PageHeader {...profile.pageHeaders.experience} /><Experience /></>; }