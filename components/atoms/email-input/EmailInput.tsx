import type { ComponentProps } from 'react';
import { Mail } from 'lucide-react';
import { Input } from '../input/Input';

type EmailInputProps = Omit<ComponentProps<typeof Input>, 'type' | 'icon' | 'alignIcon'>;

export function EmailInput(props: Readonly<EmailInputProps>) {
    return <Input type="email" icon={<Mail />} {...props} />;
}
