'use client';

import { useState } from 'react';
import { Dialog } from '../../../../dialog/Dialog';
import { Text } from '../../../../text/Text';
import { ORDERS, type Order } from '../orders';
import { Table, type TableProps } from '../../../Table';

type OrdersWithDialogProps = {
    stacked?: TableProps<Order>['stacked'];
};

export function OrdersWithDialog(props: Readonly<OrdersWithDialogProps>) {
    const { stacked } = props;
    const [openOrder, setOpenOrder] = useState<Order>(ORDERS[0]);
    const [isOpen, setIsOpen] = useState(false);

    function openDialog(order: Order) {
        setOpenOrder(order);
        setIsOpen(true);
    }

    return (
        <>
            <Table
                caption="Orders"
                stacked={stacked}
                rowKey="id"
                rowName="Order"
                rows={ORDERS}
                rowAction={{
                    type: 'button',
                    buttonAttributes: ({ row }) => ({ 'aria-haspopup': 'dialog', onClick: () => openDialog(row) }),
                }}
                columns={[
                    { header: 'Order', renderer: ({ row }) => row.number },
                    { header: 'Customer', renderer: ({ row }) => row.customer },
                    { header: 'Total', renderer: ({ row }) => row.total },
                ]}
            />
            <Dialog open={isOpen} onOpenChange={setIsOpen} title={`Order ${openOrder.number}`}>
                <Text noMarginBottom>
                    {openOrder.customer} placed this order on {openOrder.date}.
                </Text>
            </Dialog>
        </>
    );
}
