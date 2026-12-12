import PageHeader from '../components/PageHeader.jsx';
import Education from '../components/Education.jsx';
import profile from '../data/profile.js';
export default function EducationPage() { return <><PageHeader {...profile.pageHeaders.education} /><Education /></>; }