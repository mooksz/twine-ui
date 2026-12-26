import type { ComponentProps } from 'react';
import { Search } from 'lucide-react';
import { Input } from '../input/Input';
import type { OmitStrict } from '@/types/omit-strict';

type SearchInputProps = OmitStrict<ComponentProps<typeof Input>, 'type' | 'icon' | 'alignIcon'>;

export function SearchInput(props: Readonly<SearchInputProps>) {
    return <Input type="search" icon={<Search />} {...props} />;
}
