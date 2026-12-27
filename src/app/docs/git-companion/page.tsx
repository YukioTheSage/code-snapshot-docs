import DocPage, { docMetadata } from '../DocPage';

export const generateMetadata = () => docMetadata('git-companion');

export default function Page() {
  return <DocPage slug="git-companion" />;
}
