import DocPage, { docMetadata } from '../DocPage';

export const generateMetadata = () => docMetadata('settings');

export default function Page() {
  return <DocPage slug="settings" />;
}
