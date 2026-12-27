import DocPage, { docMetadata } from '../DocPage';

export const generateMetadata = () => docMetadata('semantic-search');

export default function Page() {
  return <DocPage slug="semantic-search" />;
}
