import type { ComponentProps } from 'react';
import { Mail } from 'lucide-react';
import { Input } from '../input/Input';
import type { OmitStrict } from '@/types/omit-strict';

type EmailInputProps = OmitStrict<ComponentProps<typeof Input>, 'type' | 'icon' | 'alignIcon'> & {
    // Lets the browser check the address. Use it with noValidate={false} on the Form.
    nativeValidation?: boolean;
};

export function EmailInput(props: Readonly<EmailInputProps>) {
    const { nativeValidation, ...rest } = props;

    return (
        <Input
            type={nativeValidation ? 'email' : 'text'}
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            icon={<Mail />}
            {...rest}
        />
    );
}
