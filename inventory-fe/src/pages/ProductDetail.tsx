import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { getProductById } from '../api/client';
import { Product } from '../types';

type LocationState = {
    from?: string;
};

const ProductDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const location = useLocation<LocationState>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const backTo = useMemo(() => {
        const from = location.state?.from;
        return typeof from === 'string' && from.trim().length > 0 ? from : '/products';
    }, [location.state]);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await getProductById(id);
                setProduct(data);
            } catch (err) {
                setError('Failed to fetch product details');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) {
        return <div className="loading">Loading product…</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    if (!product) {
        return (
            <div className="card">
                <div className="cardBody">
                    <div className="pageHeader">
                        <div>
                            <h1 className="pageTitle">Product not found</h1>
                            <p className="pageSubtitle">The requested product code doesn't exist.</p>
                        </div>
                        <Link className="btn btnGhost" to={backTo}>
                            Back
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="pageHeader">
                <div>
                    <h1 className="pageTitle">{product.description}</h1>
                    <p className="pageSubtitle">Product details</p>
                </div>
                <Link className="btn btnGhost" to={backTo}>
                    Back
                </Link>
            </div>

            <div className="card">
                <div className="cardHeader">
                    <h2 className="cardTitle">Overview</h2>
                    <span className="pill">{product.code}</span>
                </div>
                <div className="cardBody">
                    <div className="muted">Code</div>
                    <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>{product.code}</div>

                    <div className="muted">Description</div>
                    <div style={{ fontSize: 16 }}>{product.description}</div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;