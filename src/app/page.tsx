import type { Metadata } from 'next';
import Loader from '../components/Loader';
import Eingang from '../components/Eingang';

export const metadata: Metadata = {
  title: "Braidz'n Tips · Braids & Nails in Liechtenstein",
};

// Portada: elige Damen o Herren y entra a su página.
export default function Home() {
  return (
    <>
      <Loader />
      <Eingang />
    </>
  );
}
