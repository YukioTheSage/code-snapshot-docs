import DocPage, { docMetadata } from '../DocPage';

export const generateMetadata = () => docMetadata('ai-agents');

export default function Page() {
  return <DocPage slug="ai-agents" />;
}
