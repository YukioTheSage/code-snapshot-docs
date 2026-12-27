import DocPage, { docMetadata } from '../DocPage';

export const generateMetadata = () => docMetadata('user-guide');

export default function Page() {
  return <DocPage slug="user-guide" />;
}
