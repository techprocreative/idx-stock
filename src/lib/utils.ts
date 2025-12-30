export const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumSignificantDigits: 3
    }).format(value);
};

export const formatBillions = (val: number): string => {
    if (Math.abs(val) >= 1000) return `${(val / 1000).toFixed(1)}T`;
    return `${val}M`;
};
