import type { ComponentProps } from 'react';
import { Phone } from 'lucide-react';
import { Input } from '../input/Input';
import type { OmitStrict } from '@/types/omit-strict';

type PhoneInputProps = OmitStrict<ComponentProps<typeof Input>, 'type' | 'icon' | 'alignIcon'>;

export function PhoneInput(props: Readonly<PhoneInputProps>) {
    return <Input type="tel" icon={<Phone />} {...props} />;
}
