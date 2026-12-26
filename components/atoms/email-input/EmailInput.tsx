import type { ComponentProps } from 'react';
import { Mail } from 'lucide-react';
import { Input } from '../input/Input';
import type { OmitStrict } from '@/types/omit-strict';

type EmailInputProps = OmitStrict<ComponentProps<typeof Input>, 'type' | 'icon' | 'alignIcon'>;

export function EmailInput(props: Readonly<EmailInputProps>) {
    return <Input type="email" icon={<Mail />} {...props} />;
}
