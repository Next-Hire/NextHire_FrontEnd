import { redirect, RedirectType } from 'next/navigation';

export default function RankingIndexPage() {
  redirect('/processo-seletivo', RedirectType.replace);
}
