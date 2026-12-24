export type Order = { id: number; number: string; customer: string; date: string; status: string; total: string };

export const ORDERS: Order[] = [
    { id: 1, number: '#1042', customer: 'Jane Doe', date: '3 March', status: 'Shipped', total: '€84.50' },
    { id: 2, number: '#1043', customer: 'John Smith', date: '4 March', status: 'Processing', total: '€129.00' },
    { id: 3, number: '#1044', customer: 'Alex Johnson', date: '6 March', status: 'Delivered', total: '€42.95' },
];

export const NO_ORDERS: Order[] = [];
