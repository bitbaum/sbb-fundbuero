import { translator } from '@/lib/i18n';
import { resolveLocale } from '@/lib/i18n/server';
import { tenant } from '@/lib/tenant';

/**
 * The line at the top of every page: this is a concept, nobody acts on a
 * report.
 *
 * It renders for EVERY tenant, because the statement is true of every build:
 * no railway runs this, so a report filed here reaches no crew. It used to
 * render only for a tenant carrying a third-party trademark, and only in the
 * app shell — so the website said "crew see the report in real time" above a
 * form that anyone could fill in, and the one sentence saying otherwise sat in
 * the footer.
 *
 * A tenant with `isConcept: true` adds that this is not that operator's site,
 * and a tenant with a real lost-property service links to it, so a person who
 * actually lost something is one tap from the place that can help.
 */
export async function ConceptNotice() {
  const t = translator(await resolveLocale());
  const named = (key: 'app.conceptNotOperator' | 'app.conceptRealService') =>
    t(key).replace('{operator}', tenant.wordmark);

  return (
    <p
      role="note"
      className="bg-app-charcoal px-4 py-1.5 text-center text-app-xs leading-snug text-white"
    >
      {t('app.conceptNotice')}
      {tenant.isConcept && ` ${named('app.conceptNotOperator')}`}
      {tenant.lostPropertyUrl && (
        <>
          {' '}
          <a
            href={tenant.lostPropertyUrl}
            rel="noreferrer"
            className="underline underline-offset-2"
          >
            {named('app.conceptRealService')}
          </a>
        </>
      )}
    </p>
  );
}
