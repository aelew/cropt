import { use, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, PropsWithChildren } from 'react';

import { IdentityContext, NamesEditableContext } from './identity-context';
import type { Identity } from './identity-context';

const SAMPLE_DISPLAY_NAME = 'Cole Venn';
export const SAMPLE_FIRST_NAME = 'Cole';
const SAMPLE_USERNAME = 'colevenn';

export function IdentityProvider({ children }: PropsWithChildren) {
  const [identity, setIdentity] = useState<Identity>({
    displayName: '',
    username: ''
  });

  const value = useMemo(
    () => ({
      identity,
      updateIdentity: (changes: Partial<Identity>) =>
        setIdentity((current) => ({ ...current, ...changes }))
    }),
    [identity]
  );

  return <IdentityContext value={value}>{children}</IdentityContext>;
}

function useIdentity() {
  const context = use(IdentityContext);

  if (!context) {
    throw new Error('useIdentity must run inside IdentityProvider');
  }

  return context;
}

interface SampleProps {
  sample?: string;
}

export function DisplayName({ sample = SAMPLE_DISPLAY_NAME }: SampleProps) {
  const { identity, updateIdentity } = useIdentity();

  return (
    <EditableText
      label="Display name"
      value={identity.displayName}
      sample={sample}
      onChange={(text) =>
        updateIdentity({ displayName: text.replace(/\s+/g, ' ').trim() })
      }
    />
  );
}

export function Username() {
  const { identity, updateIdentity } = useIdentity();

  return (
    <EditableText
      label="Username"
      value={identity.username}
      sample={SAMPLE_USERNAME}
      onChange={(text) =>
        updateIdentity({
          username: text.replace(/\s+/g, '').replace(/^@+/, '')
        })
      }
    />
  );
}

export function FirstName({ sample = SAMPLE_FIRST_NAME }: SampleProps) {
  const { identity } = useIdentity();

  return identity.displayName.split(' ')[0] || sample;
}

interface EditableTextProps {
  label: string;
  value: string;
  sample: string;
  onChange: (text: string) => void;
}

function EditableText({ label, value, sample, onChange }: EditableTextProps) {
  const isEditable = use(NamesEditableContext);
  const textRef = useRef<HTMLSpanElement>(null);
  const valueOnFocus = useRef(value);
  const text = value || sample;

  // React must not rewrite this text during an edit because that moves the caret
  const [initialText] = useState(text);

  useLayoutEffect(() => {
    const element = textRef.current;

    if (element && element !== document.activeElement) {
      element.textContent = text;
    }
  }, [text]);

  if (!isEditable) {
    return text;
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    if (event.nativeEvent.isComposing) {
      return;
    }

    if (event.key === 'Escape') {
      onChange(valueOnFocus.current);
    }

    if (event.key === 'Enter' || event.key === 'Escape') {
      event.preventDefault();
      event.currentTarget.blur();
    }
  };

  return (
    <span
      ref={textRef}
      role="textbox"
      aria-label={label}
      aria-placeholder={sample}
      data-placeholder={sample}
      tabIndex={0}
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      spellCheck={false}
      autoCapitalize="off"
      autoCorrect="off"
      enterKeyHint="done"
      className="focus:inset-ring-ring cursor-text rounded-[3px] wrap-anywhere outline-none empty:before:opacity-50 empty:before:content-[attr(data-placeholder)] hover:bg-blue-500/15 focus:bg-blue-500/15 focus:inset-ring"
      onFocus={() => {
        valueOnFocus.current = value;
      }}
      onInput={({ currentTarget }) => {
        const nextText = currentTarget.innerText;

        // browsers can leave a line break behind, which hides the placeholder
        if (!nextText.trim()) {
          currentTarget.replaceChildren();
        }

        onChange(nextText);
      }}
      onKeyDown={handleKeyDown}
      onBlur={({ currentTarget }) => {
        currentTarget.textContent = text;
        currentTarget.closest('.truncate')?.scrollTo({ left: 0 });
      }}
    >
      {initialText}
    </span>
  );
}
