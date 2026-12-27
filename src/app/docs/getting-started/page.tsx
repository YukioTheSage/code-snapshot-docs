import DocPage, { docMetadata } from '../DocPage';

export const generateMetadata = () => docMetadata('getting-started');

export default function Page() {
  return <DocPage slug="getting-started" />;
}
