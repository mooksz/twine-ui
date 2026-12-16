export type Option = {
    label: string;
    value: string;
    disabled?: boolean;
};

export type GroupOptions<T> = {
    label: string;
    options: T[];
};
