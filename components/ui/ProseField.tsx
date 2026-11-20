'use client';

import { DictationField, type DictationFieldProps } from '@bitbaum/chatkit/react';
import '@bitbaum/chatkit/styles.css';

import { useT } from '@/lib/i18n/LocaleProvider';

/**
 * Every box a person types sentences into: chatkit's `DictationField` with
 * this app's words.
 *
 * ── VOICE ───────────────────────────────────────────────────────────────────
 *
 * No `transcribeUrl`, on purpose: the microphone uses the browser's own
 * recogniser only. This product uploads no audio and stores no transcript —
 * the words land in the box exactly as if typed, and only what the person
 * then submits is kept. Where the browser has no recogniser the field says
 * so, and the keyboard's own dictation still works.
 */
export function ProseField(props: Omit<DictationFieldProps, 'voice' | 'labels'>) {
  const t = useT();
  return (
    <DictationField
      {...props}
      voice={{}}
      labels={{
        voice: t('voice.voice'),
        voiceStop: t('voice.voiceStop'),
        listening: t('voice.listening'),
        dismiss: t('voice.dismiss'),
        retryTake: t('voice.retryTake'),
        dictation: {
          mic: t('voice.mic'),
          silence: t('voice.silence'),
          unavailable: t('voice.unavailable'),
        },
      }}
    />
  );
}
