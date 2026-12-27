import DocPage, { docMetadata } from '../DocPage';

export const generateMetadata = () => docMetadata('troubleshooting');

export default function Page() {
  return <DocPage slug="troubleshooting" />;
}
