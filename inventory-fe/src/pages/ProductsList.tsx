import React, { useEffect, useMemo, useState } from 'react';
import { Link, useHistory, useLocation } from 'react-router-dom';
import { getProductsPage } from '../api/client';
import { Product } from '../types';

const ProductsList: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [total, setTotal] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const location = useLocation();
    const history = useHistory();

    const pageSize = 10;

    const getQueryNumber = (key: string): number | undefined => {
        const params = new URLSearchParams(location.search);
        const raw = params.get(key);
        if (!raw) return undefined;
        const parsed = Number.parseInt(raw, 10);
        return Number.isFinite(parsed) ? parsed : undefined;
    };

    const getInitialPage = (): number => {
        const queryPage = getQueryNumber('page');
        if (queryPage && queryPage > 0) return queryPage;
        return 1;
    };
    const [page, setPage] = useState<number>(() => getInitialPage());

    useEffect(() => {
        const fetchPage = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await getProductsPage({ page, pageSize });
                setProducts(response.items);
                setTotal(response.total);
            } catch (err) {
                setError('Failed to fetch products');
                setProducts([]);
                setTotal(0);
            } finally {
                setLoading(false);
            }
        };

        fetchPage();
    }, [page]);

    // Sync state from URL (e.g., when navigating back/forward)
    useEffect(() => {
        const nextPage = getInitialPage();
        if (nextPage !== page) setPage(nextPage);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.search]);

    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    // Clamp page if the dataset/pageSize changes
    useEffect(() => {
        if (page > totalPages) setPage(totalPages);
    }, [page, totalPages]);

    // Sync URL from state
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        params.set('page', String(page));
        params.set('pageSize', String(pageSize));

        const nextSearch = `?${params.toString()}`;
        if (nextSearch !== location.search) {
            history.replace({ pathname: location.pathname, search: nextSearch });
        }
    }, [history, location.pathname, location.search, page, pageSize]);

    const rangeStart = total === 0 ? 0 : (page - 1) * pageSize + 1;
    const rangeEnd = total === 0 ? 0 : Math.min(total, (page - 1) * pageSize + products.length);

    if (loading) {
        return <div className="loading">Loading products…</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    return (
        <div>
            <div className="pageHeader">
                <div>
                    <h1 className="pageTitle">Products</h1>
                    <p className="pageSubtitle">Browse products from the inventory API.</p>
                </div>
            </div>

            <div className="card tableWrap">
                <div className="cardHeader">
                    <h2 className="cardTitle">Product Catalog</h2>
                    <span className="pill">
                        {rangeStart}-{rangeEnd} of {total}
                    </span>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th style={{ width: 180 }}>Code</th>
                            <th>Description</th>
                            <th style={{ width: 120 }}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.code}>
                                <td>
                                    <span className="pill">{product.code}</span>
                                </td>
                                <td>{product.description}</td>
                                <td style={{ textAlign: 'right' }}>
                                    <Link
                                        className="btn btnGhost"
                                        to={{
                                            pathname: `/product/${encodeURIComponent(product.code)}`,
                                            state: { from: `${location.pathname}${location.search}` },
                                        }}
                                    >
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="paginationBar">
                    <div className="paginationLeft">
                        <span className="muted">10 per page</span>
                    </div>

                    <div className="paginationRight">
                        <span className="muted">
                            Page {page} of {totalPages}
                        </span>
                        <div className="paginationButtons">
                            <button className="btn btnGhost" onClick={() => setPage(1)} disabled={page <= 1}>
                                First
                            </button>
                            <button className="btn btnGhost" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1}>
                                Prev
                            </button>
                            <button
                                className="btn btnGhost"
                                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                disabled={page >= totalPages}
                            >
                                Next
                            </button>
                            <button className="btn btnGhost" onClick={() => setPage(totalPages)} disabled={page >= totalPages}>
                                Last
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductsList;