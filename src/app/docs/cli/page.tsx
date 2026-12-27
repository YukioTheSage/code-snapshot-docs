import DocPage, { docMetadata } from '../DocPage';

export const generateMetadata = () => docMetadata('cli');

export default function Page() {
  return <DocPage slug="cli" />;
}
