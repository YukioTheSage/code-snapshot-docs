import DocPage, { docMetadata } from '../DocPage';

export const generateMetadata = () => docMetadata('faqs');

export default function Page() {
  return <DocPage slug="faqs" />;
}
