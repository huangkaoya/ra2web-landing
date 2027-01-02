import SubpageLayout from '@/components/SubpageLayout';
import { getI18n } from '@/i18n/get-locale';

export default async function NotFound() {
  const { m } = await getI18n();

  return (
    <SubpageLayout title={m.notFound.title}>
      <p className="py-8 text-center text-[#b9c7d4]">{m.notFound.body}</p>
    </SubpageLayout>
  );
}
