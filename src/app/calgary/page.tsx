import { permanentRedirect } from 'next/navigation';

// Old address: a permanent redirect tells search engines to move it to the home page.
export default function CalgaryPage() {
  permanentRedirect('/');
}
