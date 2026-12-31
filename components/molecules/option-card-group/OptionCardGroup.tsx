import { CheckboxGroup as BaseCheckboxGroup } from '@base-ui/react/checkbox-group';
import { Field } from '@base-ui/react/field';
import { Fieldset } from '@base-ui/react/fieldset';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import type { ImageProps } from 'next/image';
import type { ReactNode, Ref } from 'react';
import { clsx } from 'clsx';
import { FieldDescription } from '@/components/atoms/field-description/FieldDescription';
import { FormFieldErrors } from '@/components/atoms/form-field-errors/FormFieldErrors';
import { Column } from '@/components/atoms/grid/column/Column';
import { Row } from '@/components/atoms/grid/row/Row';
import { Label } from '@/components/atoms/label/Label';
import { OptionCard } from '../option-card/OptionCard';
import css from './OptionCardGroup.module.scss';
import { toErrorList } from '@/utils/to-error-list';
import type { FieldError } from '@/types/field-error';

const ONE_TWO_THREE_FOUR_ACROSS_SIZES =
    '(min-width: 992px) 25vw, (min-width: 768px) 33vw, (min-width: 576px) 50vw, 100vw';

type OptionCardGroupOption = {
    value: string;
    label: ReactNode;
    labelSrOnly?: boolean;
    image: Pick<ImageProps, 'src'>;
    price?: string;
    disabled?: boolean;
};

type OptionCardGroupBaseUIProps = Pick<
    Field.Root.Props,
    'name' | 'validationMode' | 'validationDebounceTime' | 'invalid' | 'disabled' | 'dirty' | 'touched' | 'actionsRef'
>;

type OptionCardGroupCheckboxBaseUIProps = Pick<BaseCheckboxGroup.Props, 'value' | 'defaultValue' | 'onValueChange'>;
type OptionCardGroupRadioBaseUIProps = Pick<
    BaseRadioGroup.Props<string>,
    'value' | 'defaultValue' | 'onValueChange' | 'required'
>;

type OptionCardGroupCheckboxProps = OptionCardGroupCheckboxBaseUIProps & {
    type?: 'checkbox';
    // The first enabled option.
    ref?: Ref<HTMLElement>;
    required?: never;
};
type OptionCardGroupRadioProps = OptionCardGroupRadioBaseUIProps & {
    type: 'radio';
    // The chosen option, or the first enabled one.
    ref?: Ref<HTMLInputElement>;
};
type OptionCardGroupTypeProps = OptionCardGroupCheckboxProps | OptionCardGroupRadioProps;

type OptionCardGroupProps = OptionCardGroupBaseUIProps &
    OptionCardGroupTypeProps & {
        legend: ReactNode;
        readOnly?: boolean;
        description?: ReactNode;
        options: OptionCardGroupOption[];
        error?: FieldError;
        className?: string;
    };

export function OptionCardGroup(props: Readonly<OptionCardGroupProps>) {
    const {
        type,
        ref,
        required,
        legend,
        readOnly,
        description,
        options,
        error,
        className,
        value,
        defaultValue,
        onValueChange,
        invalid,
        disabled,
        ...rest
    } = props;
    const firstEnabledOption = options.find(option => !option.disabled);

    return (
        <Field.Root
            invalid={!disabled && (invalid || toErrorList(error).length > 0)}
            disabled={disabled}
            className={clsx(css['option-card-group'], className)}
            {...rest}
        >
            <Fieldset.Root
                className={css.group}
                disabled={disabled}
                render={
                    type === 'radio' ? (
                        <BaseRadioGroup
                            value={value}
                            defaultValue={defaultValue}
                            onValueChange={onValueChange}
                            required={required}
                            readOnly={readOnly}
                            inputRef={ref}
                        />
                    ) : (
                        <BaseCheckboxGroup value={value} defaultValue={defaultValue} onValueChange={onValueChange} />
                    )
                }
            >
                <Fieldset.Legend
                    render={
                        <Label asFieldsetLabel className={css.legend} readOnly={readOnly}>
                            {legend}
                        </Label>
                    }
                />

                {description && (
                    <Field.Description
                        render={<FieldDescription className={css.description}>{description}</FieldDescription>}
                    />
                )}

                <div className={css['options-and-errors']}>
                    <Row>
                        {options.map(option => {
                            const cardProps = {
                                image: { src: option.image.src, sizes: ONE_TWO_THREE_FOUR_ACROSS_SIZES },
                                label: option.label,
                                labelSrOnly: option.labelSrOnly,
                                price: option.price,
                                value: option.value,
                                disabled: option.disabled,
                            };

                            return (
                                <Column key={option.value} spanPhablet={6} spanTablet={4} spanLaptop={3}>
                                    {type === 'radio' ? (
                                        <OptionCard type="radio" {...cardProps} />
                                    ) : (
                                        <OptionCard
                                            ref={option === firstEnabledOption ? ref : undefined}
                                            readOnly={readOnly}
                                            {...cardProps}
                                        />
                                    )}
                                </Column>
                            );
                        })}
                    </Row>

                    <FormFieldErrors error={disabled ? undefined : error} />
                </div>
            </Fieldset.Root>
        </Field.Root>
    );
}
