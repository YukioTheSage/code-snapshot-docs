import DocPage, { docMetadata } from '../DocPage';

export const generateMetadata = () => docMetadata('roadmap');

export default function Page() {
  return <DocPage slug="roadmap" />;
}
