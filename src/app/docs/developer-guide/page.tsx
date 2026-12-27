import DocPage, { docMetadata } from '../DocPage';

export const generateMetadata = () => docMetadata('developer-guide');

export default function Page() {
  return <DocPage slug="developer-guide" />;
}
