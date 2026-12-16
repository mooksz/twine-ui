import type { ComponentProps } from 'react';
import { Phone } from 'lucide-react';
import { Input } from '../input/Input';

type PhoneInputProps = Omit<ComponentProps<typeof Input>, 'type' | 'icon' | 'alignIcon'>;

export function PhoneInput(props: Readonly<PhoneInputProps>) {
    return <Input type="tel" icon={<Phone />} {...props} />;
}
