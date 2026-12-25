import { use, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, PropsWithChildren } from 'react';

import { EditingContext, IdentityContext } from './identity-context';
import type { Identity } from './identity-context';

const SAMPLE_DISPLAY_NAME = 'Cole Venn';
export const SAMPLE_FIRST_NAME = 'Cole';
const SAMPLE_USERNAME = 'colevenn';

export function IdentityProvider({ children }: PropsWithChildren) {
  const [identity, setIdentity] = useState<Identity>({
    displayName: '',
    username: '',
    fields: {}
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

  return (
    <PreviewText label="First name" field="mention">
      {identity.displayName.split(' ')[0] || sample}
    </PreviewText>
  );
}

interface PreviewTextProps extends PropsWithChildren {
  label: string;
  field?: string;
  mentionClassName?: string;
}

export function PreviewText({
  label,
  field,
  children,
  mentionClassName
}: PreviewTextProps) {
  const { identity, updateIdentity } = useIdentity();
  const { platform } = use(EditingContext);

  if (typeof children !== 'string') {
    return children;
  }

  const key = `${platform}:${label}:${field ?? children}`;

  return (
    <EditableText
      label={label}
      sample={children}
      mentionClassName={mentionClassName}
      value={identity.fields[key] ?? ''}
      onChange={(text) =>
        updateIdentity({
          fields: {
            ...identity.fields,
            [key]: text.replace(/\s+/g, ' ').trim()
          }
        })
      }
    />
  );
}

function showText(
  element: HTMLSpanElement,
  text: string,
  mentionClassName?: string
) {
  if (!mentionClassName) {
    element.textContent = text;

    return;
  }

  const parts = text.split(/(@[\w.]*\w)/g);
  element.replaceChildren(
    ...parts.map((part, index) => {
      if (index % 2 === 0) {
        return part;
      }

      const mention = document.createElement('span');
      mention.className = mentionClassName;
      mention.textContent = part;

      return mention;
    })
  );
}

interface EditableTextProps {
  label: string;
  value: string;
  sample: string;
  mentionClassName?: string;
  onChange: (text: string) => void;
}

function EditableText({
  label,
  value,
  sample,
  mentionClassName,
  onChange
}: EditableTextProps) {
  const { editable } = use(EditingContext);
  const textRef = useRef<HTMLSpanElement>(null);
  const valueOnFocus = useRef(value);
  const text = value || sample;

  // React must not rewrite this text during an edit because that moves the caret
  const [initialText] = useState(text);

  useLayoutEffect(() => {
    const element = textRef.current;

    if (element && element !== document.activeElement) {
      showText(element, text, mentionClassName);
    }
  }, [text, mentionClassName]);

  if (!editable) {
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
      tabIndex={0}
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      spellCheck={false}
      autoCapitalize="off"
      autoCorrect="off"
      enterKeyHint="done"
      className="focus:inset-ring-ring cursor-text rounded-[3px] wrap-anywhere outline-none empty:before:opacity-50 empty:before:content-[attr(aria-placeholder)] hover:bg-blue-500/15 focus:bg-blue-500/15 focus:inset-ring"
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
        showText(currentTarget, text, mentionClassName);
        currentTarget.closest('.truncate')?.scrollTo({ left: 0 });
      }}
    >
      {initialText}
    </span>
  );
}
