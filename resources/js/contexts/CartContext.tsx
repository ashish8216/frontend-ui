import { router } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import { formatPrice } from '@/lib/price';
import { checkout } from '@/routes';
import { remove, update } from '@/routes/cart';
import type { Order, Product } from '@/types';

interface Props {
    order: Order | null;
}

export default function CartContext({ order }: Props) {
    const items = order?.items ?? [];

    const [loadingMap, setLoadingMap] = useState<Record<number, boolean>>({});

    const [qtyValues, setQtyValues] = useState<Record<number, number>>(() => {
        const initial: Record<number, number> = {};
        (order?.items ?? []).forEach((item) => {
            initial[item.id] = Number(item.quantity ?? 1);
        });

        return initial;
    });

    const getQty = (item: Order['items'][number]) =>
        qtyValues[item.id] ?? item.quantity ?? 1;

    const getPrice = (product?: Product | null): number =>
        Number(product?.main_price ?? product?.mrp_price ?? 0);

    const normalizeVat = (vat?: number): number => {
        const v = Number(vat ?? 0);

        return v > 1 ? v / 100 : v;
    };

    const getVatRate = (product?: Product | null): number =>
        normalizeVat(product?.vat_rate);

    /* ================= UPDATE ================= */
    const updateQuantity = (itemId: number, qty: number) => {
        const safeQty = Math.max(1, qty);

        setQtyValues((prev) => ({
            ...prev,
            [itemId]: safeQty,
        }));

        setLoadingMap((prev) => ({ ...prev, [itemId]: true }));

        router.patch(
            update(itemId),
            { quantity: safeQty },
            {
                preserveScroll: true,
                preserveState: true,
                onFinish: () =>
                    setLoadingMap((prev) => ({
                        ...prev,
                        [itemId]: false,
                    })),
            }
        );
    };

    /* ================= REMOVE ================= */
    const removeFromCart = (itemId: number) => {
        setLoadingMap((prev) => ({ ...prev, [itemId]: true }));

        router.delete(remove(itemId), {
            preserveScroll: true,
            preserveState: true,
            onFinish: () =>
                setLoadingMap((prev) => ({
                    ...prev,
                    [itemId]: false,
                })),
        });
    };

    /* ================= TOTALS (FIXED) ================= */
    const { subtotal, vatAmount, grandTotal } = useMemo(() => {
        let subtotal = 0;
        let vatAmount = 0;

        items.forEach((item) => {
            const qty = getQty(item);
            const price = getPrice(item.product);
            const vatRate = getVatRate(item.product);

            const line = price * qty;
            const vat = line * vatRate;

            subtotal += line;
            vatAmount += vat;
        });

        return {
            subtotal,
            vatAmount,
            grandTotal: subtotal + vatAmount,
        };

    }, [items, qtyValues]);

    /* ================= UI ================= */
    return (
        <div className="container py-4">
            <h2 className="mb-4 text-xl font-bold">Shopping Cart</h2>

            <div className="overflow-x-auto rounded-lg border">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="p-3 text-left">Product</th>
                            <th className="p-3 text-center">Code</th>
                            <th className="p-3 text-center">Carton</th>
                            <th className="p-3 text-center">Price</th>
                            <th className="p-3 text-center">Qty</th>
                            <th className="p-3 text-center">Subtotal</th>
                            <th className="p-3 text-center">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {items.length > 0 ? (
                            items.map((item) => {
                                const product = item.product;
                                const price = getPrice(product);
                                const qty = getQty(item);
                                const vatRate = getVatRate(product);
                                const loading = loadingMap[item.id];

                                return (
                                    <tr key={item.id} className="border-t">
                                        <td className="p-3 flex items-center gap-3">
                                            <img
                                                src={
                                                    product?.image
                                                        ? `/storage/${product.image}`
                                                        : '/default-product.png'
                                                }
                                                className="h-12 w-12 rounded object-cover"
                                            />
                                            {product?.name}
                                        </td>

                                        <td className="p-3 text-center">
                                            {product?.code}
                                        </td>

                                        <td className="p-3 text-center">
                                            {product?.carton_quantity_to_piece}
                                        </td>

                                        <td className="p-3 text-center">
                                            {formatPrice(price)}
                                            {vatRate > 0 && (
                                                <div className="text-xs text-gray-500">
                                                    VAT {(vatRate * 100).toFixed(0)}%
                                                </div>
                                            )}
                                        </td>

                                        <td className="p-3 text-center">
                                            <div className="flex justify-center gap-2">
                                                <button
                                                    onClick={() =>
                                                        updateQuantity(item.id, qty - 1)
                                                    }
                                                    disabled={loading || qty <= 1}
                                                >
                                                    -
                                                </button>

                                                <input
                                                    value={qty}
                                                    onChange={(e) =>
                                                        setQtyValues((p) => ({
                                                            ...p,
                                                            [item.id]:
                                                                Number(e.target.value) || 1,
                                                        }))
                                                    }
                                                    onBlur={() =>
                                                        updateQuantity(item.id, qty)
                                                    }
                                                    className="w-12 text-center border"
                                                />

                                                <button
                                                    onClick={() =>
                                                        updateQuantity(item.id, qty + 1)
                                                    }
                                                    disabled={loading}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </td>

                                        <td className="p-3 text-center">
                                            {formatPrice(price * qty)}
                                        </td>

                                        <td className="p-3 text-center">
                                            <button
                                                onClick={() =>
                                                    removeFromCart(item.id)
                                                }
                                                disabled={loading}
                                                className="text-red-500"
                                            >
                                                {loading ? '...' : 'Remove'}
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan={7} className="p-6 text-center">
                                    Cart is empty
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="mt-6 flex justify-end">
                <div className="bg-gray-50 p-4 text-right space-y-1">
                    <p>Subtotal: {formatPrice(subtotal)}</p>
                    <p>VAT: {formatPrice(vatAmount)}</p>
                    <p className="font-bold">
                        Grand Total: {formatPrice(grandTotal)}
                    </p>

                    <button
                        onClick={() => router.get(checkout())}
                        disabled={items.length === 0}
                        className="mt-2 bg-green-600 text-white px-4 py-2 rounded"
                    >
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
}