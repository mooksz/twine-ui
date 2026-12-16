import type { ComponentProps } from 'react';
import { Search } from 'lucide-react';
import { Input } from '../input/Input';

type SearchInputProps = Omit<ComponentProps<typeof Input>, 'type' | 'icon' | 'alignIcon'>;

export function SearchInput(props: Readonly<SearchInputProps>) {
    return <Input type="search" icon={<Search />} {...props} />;
}
