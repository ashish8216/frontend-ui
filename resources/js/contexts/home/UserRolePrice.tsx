import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faUser, faStore, faTruck, faMapMarkedAlt, faChartLine, faSeedling, faFlask, faTools } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import type { UserRole } from '@/types';

interface Role {
    id: UserRole;
    label: string;
    desc: string;
    icon: IconDefinition;
    color: keyof typeof colorClasses;
    tiers: number;
}

interface Product {
    name: string;
    colors: (keyof typeof colorClasses)[];
    prices: number[];
    icon: IconDefinition;
}

const colorClasses = {
    gray: 'text-gray-600',
    green: 'text-green-600',
    blue: 'text-blue-600',
    yellow: 'text-yellow-600',
    purple: 'text-purple-600',
};

export default function UserRolePrice() {
    const [selectedRole, setSelectedRole] = useState<UserRole>('mrp');

    const roleTierLimit: Record<UserRole, number> = {
        mrp: 1,
        retailer: 2,
        dealer: 3,
        shareholder: 4,
        provincedealer: 5,
    };

    const roles: Role[] = [
        {
            id: 'mrp',
            label: 'Not Logged In',
            desc: 'Public User',
            icon: faUser,
            color: 'gray',
            tiers: 1,
        },
        {
            id: 'retailer',
            label: 'Retailer',
            desc: 'Shop Owner',
            icon: faStore,
            color: 'green',
            tiers: 2,
        },
        {
            id: 'dealer',
            label: 'Dealer',
            desc: 'Authorized Distributor',
            icon: faTruck,
            color: 'blue',
            tiers: 3,
        },
        {
            id: 'shareholder',
            label: 'Shareholder',
            desc: 'Investor / Partner',
            icon: faChartLine,
            color: 'yellow',
            tiers: 4,
        },
        {
            id: 'provincedealer',
            label: 'Province Dealer',
            desc: 'Regional Distributor',
            icon: faMapMarkedAlt,
            color: 'purple',
            tiers: 5,
        },
    ];

    const products: Product[] = [
        {
            name: 'Premium Hybrid Seeds',
            colors: ['green', 'green', 'blue', 'purple', 'yellow'],
            prices: [850, 765, 722, 680, 638],
            icon: faSeedling,
        },
        {
            name: 'Organic Fertilizer',
            colors: ['blue', 'green', 'blue', 'purple', 'yellow'],
            prices: [3200, 2880, 2720, 2560, 2400],
            icon: faFlask,
        },
        {
            name: 'Farm Tool Kit',
            colors: ['purple', 'green', 'blue', 'purple', 'yellow'],
            prices: [4500, 4050, 3825, 3600, 3375],
            icon: faTools,
        },
    ];

    const tiers = ['MRP', 'Retailer', 'Dealer', 'Shareholder', 'Province Dealer'];

    return (
        <main className="bg-gray-50 py-12">
            <div className="container mx-auto px-4">
                {/* User Role Selection */}
                <section className="mb-16">
                    <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
                        Select User Role to Visualize Pricing Flow
                    </h2>

                    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {roles.map((role) => {
                            const isActive = selectedRole === role.id;

                            return (
                                <button
                                    key={role.id}
                                    type="button"
                                    onClick={() => setSelectedRole(role.id)}
                                    className={`rounded-2xl border-2 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${isActive
                                        ? 'border-black bg-white shadow-xl'
                                        : 'border-gray-200 bg-white hover:border-gray-300'
                                        }`}
                                >
                                    <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full">
                                        <FontAwesomeIcon
                                            icon={role.icon}
                                            className={`text-5xl ${colorClasses[role.color]}`}
                                        />
                                    </div>

                                    <h3 className="mb-1 text-lg font-bold text-gray-900">
                                        {role.label}
                                    </h3>

                                    <p className="mb-1 text-sm text-gray-600">{role.desc}</p>

                                    <span className="inline-flex text-xs font-semibold">
                                        {role.tiers === 1
                                            ? 'See Only MRP'
                                            : role.id === 'provincedealer'
                                                ? 'See All 5 Price Tiers'
                                                : `See ${role.tiers} Price Tiers`}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Product Pricing Cards */}
                <section>
                    <h2 className="mb-10 text-center text-3xl font-bold text-gray-900">
                        Example Products with Multi-Tier Pricing
                    </h2>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {products.map((product, idx) => (
                            <div
                                key={idx}
                                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="border-b border-gray-100 p-6 text-center">
                                    <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full">
                                        <FontAwesomeIcon
                                            icon={product.icon}
                                            className={`text-5xl ${colorClasses[product.colors[0]]}`}
                                        />
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900">
                                        {product.name}
                                    </h3>
                                </div>

                                <div className="space-y-3 p-4">
                                    {tiers.map((tier, i) => {
                                        if (i >= roleTierLimit[selectedRole]) {
                                            return null;
                                        }

                                        return (
                                            <div
                                                key={tier}
                                                className="flex items-center justify-between"
                                            >
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-medium">
                                                        {tier} Price
                                                    </span>

                                                    {i === roleTierLimit[selectedRole] - 1 &&
                                                        selectedRole !== 'mrp' && (
                                                            <span className="text-xs text-gray-500">
                                                                Visible for your role
                                                            </span>
                                                        )}
                                                </div>

                                                <span className="text-lg font-bold">
                                                    Rs. {product.prices[i].toLocaleString()}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}
